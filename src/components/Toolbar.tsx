import type { DrawColor, DrawTool } from '../hooks/useExcalidrawControl'

interface Props {
  pageNumber: number
  numPages: number
  color: DrawColor
  activeTool: DrawTool
  onToolSelect: (tool: DrawTool) => void
  onToggleColor: () => void
  onOpenFile: () => void
}

const TOOLS: { id: DrawTool; label: string; title: string }[] = [
  { id: 'rectangle', label: '▭', title: 'Rectangle (B)' },
  { id: 'ellipse',   label: '◯', title: 'Circle (C)' },
  { id: 'arrow',     label: '↗', title: 'Arrow (A)' },
  { id: 'text',      label: 'T', title: 'Text (T)' },
  { id: 'eraser',    label: '⌫', title: 'Eraser (E)' },
]

export function Toolbar({ pageNumber, numPages, color, activeTool, onToolSelect, onToggleColor, onOpenFile }: Props) {
  return (
    <div className="toolbar-strip">
      <div className="toolbar-tools">
        {TOOLS.map(t => (
          <button
            key={t.id}
            className={`tool-btn${activeTool === t.id ? ' active' : ''}`}
            onClick={() => onToolSelect(t.id)}
            title={t.title}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="toolbar-divider" />

      <button
        className="color-btn"
        onClick={onToggleColor}
        title={`Color: ${color} (R)`}
        style={{ color: color === 'red' ? '#ff6b6b' : '#d0d0d0' }}
      >
        ●
      </button>

      <div className="toolbar-divider" />

      <span className="page-indicator">{pageNumber}/{numPages}</span>

      <div className="toolbar-divider" />

      <button className="tool-btn" onClick={onOpenFile} title="Open PDF">
        ⬆
      </button>
    </div>
  )
}
