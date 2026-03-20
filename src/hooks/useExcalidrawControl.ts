import { useCallback, useRef, useState } from 'react'
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types'

export type DrawColor = 'black' | 'red'
export type DrawTool = 'selection' | 'rectangle' | 'ellipse' | 'arrow' | 'text' | 'eraser'

const COLOR_VALUES: Record<DrawColor, string> = {
  black: '#1e1e1e',
  red: '#e03131',
}

export function useExcalidrawControl() {
  const apiRef = useRef<ExcalidrawImperativeAPI | null>(null)
  const selectedIdsRef = useRef<Record<string, boolean>>({})
  const [color, setColorState] = useState<DrawColor>('black')
  const [activeTool, setActiveTool] = useState<DrawTool>('selection')

  const setApi = useCallback((api: ExcalidrawImperativeAPI) => {
    apiRef.current = api
  }, [])

  const setSelectedIds = useCallback((ids: Record<string, boolean>) => {
    selectedIdsRef.current = ids
  }, [])

  const setTool = useCallback((tool: DrawTool) => {
    setActiveTool(tool)
    apiRef.current?.setActiveTool({ type: tool })
  }, [])

  const toggleColor = useCallback(() => {
    setColorState(prev => {
      const next: DrawColor = prev === 'black' ? 'red' : 'black'
      const nextHex = COLOR_VALUES[next]

      // Update the active stroke color for new elements
      apiRef.current?.updateScene({
        appState: { currentItemStrokeColor: nextHex } as never,
      })

      // Also recolor any currently selected elements
      const selectedIds = selectedIdsRef.current
      const hasSelection = Object.values(selectedIds).some(Boolean)
      if (hasSelection) {
        const elements = apiRef.current?.getSceneElements() ?? []
        const updated = elements.map((el: Record<string, unknown>) =>
          selectedIds[el.id as string]
            ? { ...el, strokeColor: nextHex }
            : el
        )
        apiRef.current?.updateScene({ elements: updated as never })
      }

      return next
    })
  }, [])

  const getElements = useCallback(() => {
    return apiRef.current?.getSceneElements() ?? []
  }, [])

  const loadElements = useCallback((elements: readonly unknown[]) => {
    apiRef.current?.updateScene({ elements: elements as never })
  }, [])

  const clearCanvas = useCallback(() => {
    apiRef.current?.updateScene({ elements: [] })
  }, [])

  const clearSelection = useCallback(() => {
    apiRef.current?.updateScene({
      appState: { selectedElementIds: {} } as never,
    })
  }, [])

  return { setApi, setSelectedIds, setTool, toggleColor, getElements, loadElements, clearCanvas, clearSelection, color, activeTool }
}
