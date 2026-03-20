import { useCallback, useEffect, useRef } from 'react'
import { Excalidraw } from '@excalidraw/excalidraw'
import type { ExcalidrawImperativeAPI, AppState } from '@excalidraw/excalidraw/types'

const INITIAL_DATA = {
  appState: {
    viewBackgroundColor: 'transparent',
    currentItemStrokeColor: '#1e1e1e',
    currentItemStrokeWidth: 2,
    currentItemRoughness: 2,
    currentItemStrokeStyle: 'solid' as const,
    currentItemOpacity: 100,
    currentItemFillStyle: 'hachure' as const,
    gridModeEnabled: false,
  },
  elements: [],
}

interface Props {
  onApi: (api: ExcalidrawImperativeAPI) => void
  onAutoSelect: () => void
  onSelectedIdsChange: (ids: Record<string, boolean>) => void
}

export function DrawingOverlay({ onApi, onAutoSelect, onSelectedIdsChange }: Props) {
  const apiRef = useRef<ExcalidrawImperativeAPI | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const prevNewElement = useRef<unknown>(null)
  const prevEditing = useRef<unknown>(null)

  // Disable spellcheck on Excalidraw's text editing textarea
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new MutationObserver(mutations => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node instanceof HTMLTextAreaElement) {
            node.spellcheck = false
          }
        }
      }
    })
    observer.observe(container, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  const handleApi = useCallback((api: ExcalidrawImperativeAPI) => {
    apiRef.current = api
    onApi(api)
  }, [onApi])

  const handleChange = useCallback((_elements: unknown, appState: AppState) => {
    const wasDrawing = prevNewElement.current !== null
    const wasEditing = prevEditing.current !== null
    const isDrawing = appState.newElement !== null
    const isEditing = appState.editingTextElement !== null

    if ((wasDrawing && !isDrawing) || (wasEditing && !isEditing)) {
      apiRef.current?.updateScene({
        appState: { selectedElementIds: {} } as never,
      })
      onAutoSelect()
    }

    onSelectedIdsChange(appState.selectedElementIds as Record<string, boolean>)

    prevNewElement.current = appState.newElement
    prevEditing.current = appState.editingTextElement
  }, [onAutoSelect, onSelectedIdsChange])

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <Excalidraw
        excalidrawAPI={handleApi}
        onChange={handleChange as never}
        initialData={INITIAL_DATA}
        UIOptions={{
          canvasActions: {
            changeViewBackgroundColor: false,
            clearCanvas: false,
            export: false,
            loadScene: false,
            saveToActiveFile: false,
            saveAsImage: false,
            toggleTheme: false,
          },
          tools: { image: false },
        }}
      />
    </div>
  )
}
