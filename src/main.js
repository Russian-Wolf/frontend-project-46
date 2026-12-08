import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export function getDiffObj(obj1, obj2) {
  console.log(`getDiffObjectInit`, obj1, obj2)
}

function resolvePath(path) {
  const cwd = process.cwd()
  return resolve(cwd, path)
}

export function readFiles(filepath1, filepath2) {
  console.log('readFilesInit', filepath1, filepath2)
  const rPath1 = resolvePath(filepath1)
  const rPath2 = resolvePath(filepath2)

  const file1 = readFileSync(rPath1, 'utf-8')
  const file2 = readFileSync(rPath2, 'utf-8')

  return { file1, file2 }
}

function parseJSONFile(file) {
  return JSON.parse(file)
}

export function parseFiles({ file1, file2 }) {
  // later will be not olny JSON
  console.log('parseFilesInit', file1, file2)
  const parsed1 = parseJSONFile(file1)
  const parsed2 = parseJSONFile(file2)

  return { parsed1, parsed2 }
}

export function formatDiff(diffObj, format) {
  console.log('formatDiff', diffObj, format)
}
