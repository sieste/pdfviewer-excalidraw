import { useCallback, useEffect, useRef, useState } from 'react'
import { PdfViewer } from './components/PdfViewer'
import { DrawingOverlay } from './components/DrawingOverlay'
import { Toolbar } from './components/Toolbar'
import { DropZone } from './components/DropZone'
import { usePdfDocument } from './hooks/usePdfDocument'
import { useExcalidrawControl } from './hooks/useExcalidrawControl'
import { useKeyboardRouter } from './hooks/useKeyboardRouter'

export default function App() {
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const { doc, numPages, error } = usePdfDocument(pdfFile)
  const [pageNumber, setPageNumber] = useState(1)
  const { setApi, setSelectedIds, setTool, toggleColor, getElements, loadElements, clearCanvas, clearSelection, color, activeTool } = useExcalidrawControl()
  const drawingLayerRef = useRef<HTMLDivElement>(null)

  const slideStore = useRef<Map<number, readonly unknown[]>>(new Map())
  const currentPageRef = useRef(1)

  // Reset viewer state when a new file is loaded
  useEffect(() => {
    if (!pdfFile) return
    setPageNumber(1)
    currentPageRef.current = 1
    slideStore.current.clear()
  }, [pdfFile])

  // Disable scroll wheel on the drawing layer so Excalidraw doesn't pan.
  // Depends on `doc` because the drawing-layer div doesn't exist until after load.
  useEffect(() => {
    const el = drawingLayerRef.current
    if (!el) return
    const handler = (e: WheelEvent) => { e.preventDefault(); e.stopPropagation() }
    el.addEventListener('wheel', handler, { passive: false, capture: true })
    return () => el.removeEventListener('wheel', handler, { capture: true })
  }, [doc])

  const navigateTo = useCallback((nextPage: number) => {
    if (nextPage < 1 || nextPage > numPages) return
    if (nextPage === currentPageRef.current) return
    slideStore.current.set(currentPageRef.current, getElements())
    const saved = slideStore.current.get(nextPage) ?? []
    loadElements(saved)
    currentPageRef.current = nextPage
    setPageNumber(nextPage)
  }, [numPages, getElements, loadElements])

  const goNext = useCallback(() => navigateTo(currentPageRef.current + 1), [navigateTo])
  const goPrev = useCallback(() => navigateTo(currentPageRef.current - 1), [navigateTo])

  const clearSlide = useCallback(() => {
    slideStore.current.delete(currentPageRef.current)
    clearCanvas()
  }, [clearCanvas])

  const clearAll = useCallback(() => {
    slideStore.current.clear()
    clearCanvas()
  }, [clearCanvas])

  useKeyboardRouter({
    onNextPage: goNext,
    onPrevPage: goPrev,
    onToolBox:     useCallback(() => setTool('rectangle'), [setTool]),
    onToolCircle:  useCallback(() => setTool('ellipse'), [setTool]),
    onToolArrow:   useCallback(() => setTool('arrow'), [setTool]),
    onToolText:    useCallback(() => setTool('text'), [setTool]),
    onToolEraser:  useCallback(() => setTool('eraser'), [setTool]),
    onToolPointer: useCallback(() => { setTool('selection'); clearSelection() }, [setTool, clearSelection]),
    onToggleColor: toggleColor,
    onClearSlide:  clearSlide,
    onClearAll:    clearAll,
  })

  if (!pdfFile) {
    return <DropZone onFile={setPdfFile} />
  }

  if (error) {
    return (
      <div style={{ color: '#f66', padding: 24, fontFamily: 'monospace' }}>
        Error loading PDF: {error}
        <br />
        <button onClick={() => setPdfFile(null)} style={{ marginTop: 12, cursor: 'pointer' }}>
          Try another file
        </button>
      </div>
    )
  }

  if (!doc) {
    return (
      <div style={{ color: '#aaa', padding: 24, fontFamily: 'monospace' }}>
        Loading…
      </div>
    )
  }

  return (
    <div className="viewer-root">
      <div className="pdf-layer">
        <PdfViewer doc={doc} pageNumber={pageNumber} />
      </div>
      <div className="drawing-layer" ref={drawingLayerRef}>
        <DrawingOverlay
          onApi={setApi}
          onAutoSelect={() => setTool('selection')}
          onSelectedIdsChange={setSelectedIds}
        />
      </div>
      <Toolbar
        pageNumber={pageNumber}
        numPages={numPages}
        color={color}
        activeTool={activeTool}
        onToolSelect={setTool}
        onToggleColor={toggleColor}
        onOpenFile={() => setPdfFile(null)}
      />
    </div>
  )
}
