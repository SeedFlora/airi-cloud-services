export const repo = 'budijuarto/airi-cloud-chat-qwen2-5-0-5b-onnx'
export const revision = 'bad5344298cbd2b2caf1ecec1162b643bb08ffb6'
export const weight = 'onnx/model_quantized.onnx'

// These fingerprints come from the verified artifact already used in AIRI.
export const modelFiles = [
  { path: 'chat_template.jinja', bytes: 2561, sha256: '8aa40ce145adb73cb3a75194dc0224702a95850ec5275cabb728496bbd749fc6' },
  { path: 'config.json', bytes: 1368, sha256: '2342a4aedee9f34659a08c973a655f0039be91bd530c2f165e58aaa3fe38d976' },
  { path: 'generation_config.json', bytes: 256, sha256: 'c6899cd9d9b30a0b9a33b1d79021fc182e27e6551c9fde5c0ef13a8752323166' },
  { path: 'LICENSE', bytes: 11343, sha256: '832dd9e00a68dd83b3c3fb9f5588dad7dcf337a0db50f7d9483f310cd292e92e' },
  { path: weight, bytes: 632089274, sha256: '4512cd69c58ec9e5440d7341c294d27889ff07f71003471273e66b939d77f9f5' },
  { path: 'tokenizer.json', bytes: 11421892, sha256: '3fd169731d2cbde95e10bf356d66d5997fd885dd8dbb6fb4684da3f23b2585d8' },
  { path: 'tokenizer_config.json', bytes: 3373, sha256: '48ced956301ac4b05216075632b0e0a5cc03d2e271208474a594f7cb6584a0be' },
]
