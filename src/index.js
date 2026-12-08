import { parseFiles, getDiffObj, formatDiff } from './main.js'

export default function genDiff(filepath1, filepath2, format = 'stylish') {
  console.log('genDiffInit', filepath1, filepath2, format)
  const { file1, file2 } = parseFiles(filepath1, filepath2)
  const diffObj = getDiffObj(file1, file2)
  const formatted = formatDiff(diffObj, format)
  return formatted
}
