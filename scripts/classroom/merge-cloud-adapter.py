"""Merge the verified Colab LoRA using its exact Qwen2.5 base on CPU."""

import argparse
import hashlib
import json
import os
import re
import shutil
import zipfile
from pathlib import Path

import torch
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer


REPO = "Qwen/Qwen2.5-0.5B-Instruct"
SYSTEM = "Answer the user’s last question directly and accurately, in the same language."
ALLOWED = {
    "adapter/adapter_config.json",
    "adapter/adapter_model.safetensors",
    "adapter/tokenizer.json",
    "adapter/tokenizer_config.json",
    "adapter/special_tokens_map.json",
    "adapter/added_tokens.json",
    "adapter/chat_template.jinja",
    "adapter/vocab.json",
    "adapter/merges.txt",
    "evaluation.json",
}
REQUIRED = {
    "adapter/adapter_config.json",
    "adapter/adapter_model.safetensors",
    "adapter/tokenizer.json",
    "adapter/tokenizer_config.json",
    "evaluation.json",
}


def load_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def unpack_adapter(archive, path):
    with zipfile.ZipFile(archive) as source:
        files = [item for item in source.infolist() if item.filename in ALLOWED and not item.is_dir()]
        if not REQUIRED.issubset(item.filename for item in files):
            raise ValueError("Arsip tidak berisi checkpoint dan tokenizer Colab yang lengkap.")
        if len({item.filename for item in files}) != len(files) or sum(item.file_size for item in files) > 70 * 1024**2:
            raise ValueError("Arsip berisi berkas duplikat atau melampaui ukuran yang wajar.")
        for item in files:
            target = path / item.filename
            target.parent.mkdir(parents=True, exist_ok=True)
            with source.open(item) as incoming, target.open("wb") as output:
                shutil.copyfileobj(incoming, output)


def messages_for(question):
    return [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}]


def evaluate(merged, tokenizer, archived_rows):
    results = []
    for row in archived_rows:
        data = tokenizer.apply_chat_template(
            messages_for(row["question"]), add_generation_prompt=True, tokenize=True, return_tensors="pt", return_dict=True
        ).to(merged.device)
        with torch.inference_mode():
            tokens = merged.generate(**data, do_sample=False, max_new_tokens=85, pad_token_id=tokenizer.pad_token_id)
        answer = tokenizer.decode(tokens[0, data["input_ids"].shape[1]:], skip_special_tokens=True).strip()
        result = {"question": row["question"], "answer": answer, "colab": row["answer"], "same_as_colab": answer == row["answer"]}
        results.append(result)
        print(f"Merged FP32 {len(results)}/{len(archived_rows)} | {answer}", flush=True)
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive", required=True, type=Path)
    parser.add_argument("--base", required=True, type=Path)
    parser.add_argument("--base-revision", required=True)
    parser.add_argument("--resolved-revision-file", required=True, type=Path)
    parser.add_argument("--merged", required=True, type=Path)
    parser.add_argument("--evidence", required=True, type=Path)
    parser.add_argument("--eval-device", choices=("auto", "cpu"), default="auto")
    args = parser.parse_args()

    sha = args.base_revision
    if not re.fullmatch(r"[0-9a-f]{40}", sha) or args.resolved_revision_file.read_text(encoding="ascii").strip() != sha:
        raise ValueError("Revisi basis lokal harus sama dengan revisi yang ditunjukkan cache Colab.")
    if not (args.base / "model.safetensors").is_file() or not (args.base / "LICENSE").is_file():
        raise ValueError("Snapshot pinned Qwen harus lengkap sebelum merge.")
    if args.merged.exists():
        raise ValueError("Gunakan direktori hasil merge yang belum ada.")

    args.evidence.mkdir(parents=True, exist_ok=True)
    with args.archive.open("rb") as stream:
        sha_archive = hashlib.file_digest(stream, "sha256").hexdigest()
    extracted = args.evidence / ("adapter-" + sha_archive[:12])
    unpack_adapter(args.archive, extracted)
    adapter = extracted / "adapter"
    config = load_json(adapter / "adapter_config.json")
    if config.get("base_model_name_or_path") != REPO or config.get("peft_type") != "LORA" or config.get("revision") not in (None, sha):
        raise ValueError("Adapter tidak menunjuk Qwen2.5 atau revisi yang sesuai.")
    archived = load_json(extracted / "evaluation.json")
    if archived.get("model") != REPO or archived.get("training") != 72 or len(archived.get("losses", [])) != 6:
        raise ValueError("Evaluasi tidak sesuai run Colab 72 contoh dan enam epoch.")
    if len(archived.get("after", [])) != 4 or not all(row.get("question") and row.get("answer") for row in archived["after"]):
        raise ValueError("Arsip harus memuat empat jawaban holdout Colab.")

    kwargs = {"local_files_only": True, "trust_remote_code": False}
    torch.set_num_threads(min(6, os.cpu_count() or 1))
    tokenizer = AutoTokenizer.from_pretrained(adapter, **kwargs)
    original_tokenizer = AutoTokenizer.from_pretrained(args.base, **kwargs)
    if tokenizer.get_vocab() != original_tokenizer.get_vocab():
        raise ValueError("Vokabulari adapter berbeda dari Qwen2.5 basis.")
    for row in archived["after"]:
        messages = messages_for(row["question"])
        template_options = {"tokenize": False, "add_generation_prompt": True}
        if tokenizer.apply_chat_template(messages, **template_options) != original_tokenizer.apply_chat_template(messages, **template_options):
            raise ValueError("Template percakapan adapter berbeda dari template basis.")

    print(f"Loading base {REPO}@{sha} and adapter SHA-256 {sha_archive}", flush=True)
    base = AutoModelForCausalLM.from_pretrained(args.base, dtype=torch.float32, low_cpu_mem_usage=True, **kwargs)
    merged = PeftModel.from_pretrained(base, adapter, is_trainable=False, **kwargs).merge_and_unload(safe_merge=True)
    merged.config.use_cache = True
    merged.eval()
    merged.save_pretrained(args.merged, safe_serialization=True)
    tokenizer.save_pretrained(args.merged)
    shutil.copyfile(args.base / "LICENSE", args.merged / "LICENSE")
    write_json(args.evidence / "merge-receipt.json", {"model": REPO, "revision": sha, "adapter_sha256": sha_archive, "system": SYSTEM, "losses": archived["losses"]})
    print(f"Full, unquantized merged checkpoint saved at {args.merged}", flush=True)
    if args.eval_device == "auto" and torch.cuda.is_available() and torch.cuda.mem_get_info()[0] > 4 * 1024**3:
        try:
            merged = merged.to("cuda")
        except torch.OutOfMemoryError:
            merged = merged.to("cpu")
    results = evaluate(merged, tokenizer, archived["after"])
    write_json(args.evidence / "merged-fp32-evaluation.json", {"system": SYSTEM, "device": str(merged.device), "results": results})
    print(f"Merged FP32 exact matches to Colab: {sum(row['same_as_colab'] for row in results)}/{len(results)}", flush=True)


if __name__ == "__main__":
    main()
