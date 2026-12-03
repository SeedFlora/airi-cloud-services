export const embeddingRepository = 'onnx-community/granite-embedding-97m-multilingual-r2-ONNX'
export const embeddingRevision = '536a9f241cb3f02a9c5995a1e708c784bd274859'

export const embeddingFiles = [
  // The conversion repository declares Apache-2.0. Its upstream IBM repository carries the license text.
  {
    path: 'LICENSE',
    repository: 'ibm-granite/granite-embedding-97m-multilingual-r2',
    revision: 'd0638e6c9b1f30388df3fd3187951b547c422883',
    bytes: 11358,
    sha256: 'cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30',
  },
  { path: 'config.json', bytes: 1215, sha256: 'ae74d55a56f779774cb9a8e63d3c2da9ae1af83c00229ffdff43d0b38407a0ee' },
  { path: 'special_tokens_map.json', bytes: 871, sha256: '013787ee251ff611722479197c00853b62113ad303cb0a36524231783c676c69' },
  { path: 'tokenizer_config.json', bytes: 12860, sha256: '6ed69389e30a8ecabfce2f9ebcdf0c908b34056f24d994340f2f216521c057d5' },
  { path: 'tokenizer.json', bytes: 25301671, sha256: '51947676cae1f991fa51c6b9a24e14ee5460e5f0b9f692f13bb3159829d1592a' },
  { path: 'onnx/model_quantized.onnx', bytes: 97858099, sha256: '704c1ebca5fbb7cd83ced41827658ac4c9990c64f7f2874d22b78044e5022e22' },
]
