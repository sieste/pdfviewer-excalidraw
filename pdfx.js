#!/usr/bin/env node
import { createServer } from './server/server.js'
import open from 'open'
import path from 'path'
import { fileURLToPath } from 'url'
import fs from 'fs'

const pdfPath = process.argv[2]
if (!pdfPath) {
  console.error('Usage: pdfx <file.pdf>')
  process.exit(1)
}

const absolutePdfPath = path.resolve(pdfPath)
if (!fs.existsSync(absolutePdfPath)) {
  console.error(`File not found: ${absolutePdfPath}`)
  process.exit(1)
}

const distDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
if (!fs.existsSync(distDir)) {
  console.error('dist/ not found — run: npm run build')
  process.exit(1)
}

const port = 4567

createServer({ pdfPath: absolutePdfPath, distDir, port }).then(() => {
  const url = `http://localhost:${port}`
  console.log(`Serving ${path.basename(absolutePdfPath)} at ${url}`)
  open(url)
})
