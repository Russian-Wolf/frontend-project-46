#!/usr/bin/env node

import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import genDiff from '../src/index.js'

const { version } = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
)

const helpText = `Usage: gendiff [options]

  Compares two configuration files and shows a difference.

  Options:
    -V, --version        output the version number
    -f, --format <type>  output format
    -h, --help           display help for command`

let parsed
try {
  parsed = parseArgs({
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'V' },
      format: { type: 'string', short: 'f' },
    },
    allowPositionals: true,
  })
}
catch (error) {
  if (!error.code?.startsWith('ERR_PARSE_ARGS_')) {
    throw error
  }
  console.error(error.message)
  console.error(helpText)
  process.exit(1)
}

const { values, positionals } = parsed

const commands = {
  help: () => {
    console.log(helpText)
    return 0
  },
  version: () => {
    console.log(version)
    return 0
  },
  diff: () => {
    if (positionals.length !== 2) {
      console.error(`gendiff: expected 2 file paths, got ${positionals.length}`)
      console.error(helpText)
      return 1
    }

    console.log(genDiff(positionals[0], positionals[1], values.format))
    return 0
  },
}

const requested = Object.keys(commands).find(name => values[name]) ?? 'diff'
process.exitCode = commands[requested]()
