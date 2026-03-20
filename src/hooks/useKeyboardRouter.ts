import { useEffect } from 'react'

interface Callbacks {
  onNextPage: () => void
  onPrevPage: () => void
  onToolBox: () => void
  onToolCircle: () => void
  onToolArrow: () => void
  onToolText: () => void
  onToolEraser: () => void
  onToolPointer: () => void
  onToggleColor: () => void
  onClearSlide: () => void
  onClearAll: () => void
}

export function useKeyboardRouter(callbacks: Callbacks) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return
      if (target.isContentEditable) return

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault()
          e.stopPropagation()
          callbacks.onNextPage()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          e.stopPropagation()
          callbacks.onPrevPage()
          break
        case 'b': case 'B':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToolBox()
          break
        case 'c': case 'C':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToolCircle()
          break
        case 'a': case 'A':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToolArrow()
          break
        case 't': case 'T':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToolText()
          break
        case 'e': case 'E':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToolEraser()
          break
        case 'r': case 'R':
          e.preventDefault(); e.stopPropagation()
          callbacks.onToggleColor()
          break
        case 'x': case 'X':
          e.preventDefault(); e.stopPropagation()
          if (e.shiftKey) {
            callbacks.onClearAll()
          } else {
            callbacks.onClearSlide()
          }
          break
        case 'Escape':
          callbacks.onToolPointer()
          break
      }
    }

    document.addEventListener('keydown', handler, { capture: true })
    return () => document.removeEventListener('keydown', handler, { capture: true })
  }, [callbacks])
}
