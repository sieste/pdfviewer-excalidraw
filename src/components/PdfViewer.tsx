import { useEffect, useRef } from 'react'
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist'

interface Props {
  doc: PDFDocumentProxy
  pageNumber: number
}

export function PdfViewer({ doc, pageNumber }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let renderTask: RenderTask | null = null

    doc.getPage(pageNumber).then(page => {
      if (cancelled) {
        page.cleanup()
        return
      }

      const dpr = window.devicePixelRatio || 1
      const vw = window.innerWidth
      const vh = window.innerHeight
      const [, , pageW, pageH] = page.view
      const scale = Math.min(vw / pageW, vh / pageH)
      const viewport = page.getViewport({ scale })

      // Render at full device resolution
      canvas.width = viewport.width * dpr
      canvas.height = viewport.height * dpr
      canvas.style.width = `${viewport.width}px`
      canvas.style.height = `${viewport.height}px`

      const ctx = canvas.getContext('2d')!
      ctx.scale(dpr, dpr)

      renderTask = page.render({ canvasContext: ctx, viewport })
      renderTask.promise
        .then(() => { page.cleanup() })
        .catch(() => { page.cleanup() })
    })

    return () => {
      cancelled = true
      renderTask?.cancel()
    }
  }, [doc, pageNumber])

  return <canvas ref={canvasRef} />
}
