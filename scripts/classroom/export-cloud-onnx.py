"""Build an AIRI-compatible Transformers.js q8 graph from a merged Qwen model."""

import argparse
import json
from pathlib import Path
from shutil import copyfile


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, document):
    path.write_text(json.dumps(document, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def export_model(merged, exported):
    from optimum.exporters.onnx import main_export

    config_path = merged / "config.json"
    config = read_json(config_path)
    if config.get("model_type") not in {"qwen2", "qwen3"}:
        raise ValueError("Model gabungan harus memakai arsitektur qwen2 atau qwen3.")
    if not list(merged.glob("*.safetensors")) or (merged / "adapter_config.json").exists():
        raise ValueError("Simpan model penuh setelah merge_and_unload dan gunakan folder baru.")

    # Transformers v5 nests RoPE settings while the pinned v4 exporter reads rope_theta at the top level.
    rope = config.get("rope_parameters")
    if isinstance(rope, dict) and "rope_theta" in rope:
        if rope.get("rope_type") != "default" or not isinstance(rope["rope_theta"], (int, float)):
            raise ValueError("Konversi konfigurasi RoPE perlu diperiksa untuk tipe non-default.")
        if config.get("rope_theta") != rope["rope_theta"]:
            config["rope_theta"] = rope["rope_theta"]
            write_json(config_path, config)
    main_export(
        str(merged),
        exported,
        task="text-generation-with-past",
        opset=18,
        device="cpu",
        no_post_process=True,
        local_files_only=True,
        trust_remote_code=False,
        do_validation=True,
        use_subprocess=False,
    )
    if not (exported / "model.onnx").is_file():
        raise RuntimeError("Optimum tidak menghasilkan model.onnx.")
    print(f"Model ONNX CPU: {exported / 'model.onnx'}")


def bundle_q8(merged, exported, bundle):
    import onnx
    from onnxruntime.quantization import QuantType, quantize_dynamic

    source = exported / "model.onnx"
    if not source.is_file():
        raise FileNotFoundError("Jalankan ekspor ONNX terlebih dahulu.")

    onnx_dir = bundle / "onnx"
    onnx_dir.mkdir(parents=True, exist_ok=True)
    output = onnx_dir / "model_quantized.onnx"
    temporary = onnx_dir / "model_quantized.pending.onnx"
    quantize_dynamic(
        str(source),
        str(temporary),
        op_types_to_quantize=["MatMul", "Gather"],
        weight_type=QuantType.QInt8,
        use_external_data_format=False,
    )
    onnx.checker.check_model(str(temporary))
    model = onnx.load_model(str(temporary), load_external_data=False)
    input_names = {value.name for value in model.graph.input}
    output_names = {value.name for value in model.graph.output}
    node_types = {node.op_type for node in model.graph.node}
    if not {"input_ids", "attention_mask", "position_ids", "past_key_values.0.key"}.issubset(input_names):
        raise RuntimeError("Kontrak input Qwen dengan KV cache tidak lengkap.")
    if not {"logits", "present.0.key"}.issubset(output_names):
        raise RuntimeError("Kontrak output Qwen dengan KV cache tidak lengkap.")
    if "MatMulInteger" not in node_types:
        raise RuntimeError("Grafik tidak memuat MatMul 8-bit.")
    if any(value.data_location == onnx.TensorProto.EXTERNAL for value in model.graph.initializer):
        raise RuntimeError("Bobot q8 harus terkandung dalam satu file ONNX.")
    del model

    tokenizer_config = read_json(merged / "tokenizer_config.json")
    external_template = merged / "chat_template.jinja"
    if external_template.is_file():
        tokenizer_config["chat_template"] = external_template.read_text(encoding="utf-8")
    if not isinstance(tokenizer_config.get("chat_template"), str) or not tokenizer_config["chat_template"].strip():
        raise ValueError("Chat template Qwen tidak tersedia.")
    config = read_json(merged / "config.json")
    for path_key in ("_name_or_path", "_commit_hash", "name_or_path"):
        config.pop(path_key, None)
    write_json(bundle / "config.json", config)
    write_json(bundle / "tokenizer_config.json", tokenizer_config)
    for filename in ("tokenizer.json", "generation_config.json"):
        copyfile(merged / filename, bundle / filename)
    for filename in ("special_tokens_map.json", "chat_template.jinja", "LICENSE", "NOTICE"):
        path = merged / filename
        if path.is_file():
            copyfile(path, bundle / filename)
    temporary.replace(output)
    print(f"Bundle q8: {bundle} ({output.stat().st_size / 1024**2:.1f} MiB ONNX)")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage", choices=("export", "quantize"))
    parser.add_argument("--merged", required=True, type=Path, help="Merged safetensors and tokenizer folder")
    parser.add_argument("--exported", required=True, type=Path, help="Temporary fp32 ONNX folder")
    parser.add_argument("--bundle", type=Path, help="Destination Transformers.js Hub model folder")
    options = parser.parse_args()
    if options.stage == "export":
        export_model(options.merged, options.exported)
    else:
        if options.bundle is None:
            parser.error("--bundle diperlukan untuk quantize")
        bundle_q8(options.merged, options.exported, options.bundle)


if __name__ == "__main__":
    main()
