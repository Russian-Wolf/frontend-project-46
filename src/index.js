import { parseFiles, readFiles, getDiffObj, formatDiff } from './main.js'

export default function genDiff(filepath1, filepath2, format = 'stylish') {
  console.log('genDiffInit', filepath1, filepath2, format)
  const files = readFiles(filepath1, filepath2)
  const { parsed1, parsed2 } = parseFiles(files)
  const diffObj = getDiffObj(parsed1, parsed2)
  const formatted = formatDiff(diffObj, format)
  return formatted
}
