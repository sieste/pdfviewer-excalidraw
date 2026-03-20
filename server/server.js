import express from 'express'
import fs from 'fs'
import path from 'path'

export async function createServer({ pdfPath, distDir, port }) {
  const app = express()

  app.use(express.static(distDir))

  app.get('/pdf', (req, res) => {
    if (!fs.existsSync(pdfPath)) {
      res.status(404).send('PDF not found')
      return
    }
    const stat = fs.statSync(pdfPath)
    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Length', stat.size)
    res.setHeader('Accept-Ranges', 'bytes')
    fs.createReadStream(pdfPath).pipe(res)
  })

  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'))
  })

  return new Promise(resolve => app.listen(port, resolve))
}
