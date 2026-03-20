import { useEffect, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import PdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = PdfjsWorkerUrl

export function usePdfDocument(file: File | null) {
  const [doc, setDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!file) return
    let cancelled = false

    file.arrayBuffer().then(buffer => {
      if (cancelled) return
      return pdfjsLib.getDocument({ data: buffer }).promise
    }).then(d => {
      if (!cancelled && d) {
        setDoc(d)
        setNumPages(d.numPages)
      }
    }).catch(e => {
      if (!cancelled) setError(String(e))
    })

    return () => { cancelled = true }
  }, [file])

  return { doc, numPages, error }
}
