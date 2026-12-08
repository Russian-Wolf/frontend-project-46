export function getDiffObj(obj1, obj2) {
  console.log(`getDiffObjectInit`, obj1, obj2)
}

export function parseFiles(filepath1, filepath2) {
  console.log('parseFilesInit', filepath1, filepath2)
  return { file1: {}, file2: {} }
}

export function formatDiff(diffObj, format) {
  console.log('formatDiff', diffObj, format)
}
