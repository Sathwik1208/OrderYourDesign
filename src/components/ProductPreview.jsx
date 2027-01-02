import { useRef, useState } from 'react'
import { Maximize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export function ProductPreview({ colour, image, imagePosition, onImagePositionChange, imageScale, text, textPosition, onTextPositionChange, fontSize, textColor, fontFamily, onReset, onClear }) {
  const [zoom, setZoom] = useState(1)
  const previewRef = useRef(null)
  const colours = {
    White: ['#f5f4ef', '#deded8', '#fff', '#d2d2cb'],
    Black: ['#30312e', '#171816', '#555650', '#151613'],
    Grey: ['#aaa9a4', '#85847f', '#c2c1bc', '#777670'],
    'Navy Blue': ['#344b68', '#1f3047', '#526987', '#1c2a3d'],
  }
  const [shirtBase, shirtShadow, shirtHighlight, shirtStroke] = colours[colour] || colours.White
  const garmentFilter = { White: 'none', Black: 'grayscale(1) brightness(.4)', Grey: 'grayscale(1) brightness(.78)', 'Navy Blue': 'grayscale(.8) sepia(.3) hue-rotate(170deg) saturate(1.5) brightness(.72)' }

  function dragStart(event, kind) {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.dataset.dragging = kind
  }

  function dragMove(event) {
    const kind = event.currentTarget.dataset.dragging
    if (!kind || !previewRef.current) return
    const bounds = event.currentTarget.parentElement.getBoundingClientRect()
    const position = {
      x: clamp(((event.clientX - bounds.left) / bounds.width) * 100, 6, 94),
      y: clamp(((event.clientY - bounds.top) / bounds.height) * 100, 8, 92),
    }
    if (kind === 'image') onImagePositionChange(position)
    else onTextPositionChange(position)
  }

  function dragEnd(event) {
    delete event.currentTarget.dataset.dragging
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  return (
    <div className="preview-column">
      <div className="preview-toolbar">
        <span><span className="preview-live-dot" /> Live preview · {colour || 'White'}</span>
        <div className="preview-zoom-controls" aria-label="Preview zoom">
          <button type="button" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(.8, +(value - .1).toFixed(1)))}><ZoomOut size={15} /></button>
          <span>{Math.round(zoom * 100)}%</span>
          <button type="button" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.4, +(value + .1).toFixed(1)))}><ZoomIn size={15} /></button>
        </div>
      </div>
      <div className="realistic-preview" ref={previewRef} style={{ '--shirt-base': shirtBase, '--shirt-shadow': shirtShadow, '--shirt-highlight': shirtHighlight, '--shirt-stroke': shirtStroke }}>
        <div className="shirt-stage" style={{ transform: `scale(${zoom})` }}>
          <img className="shirt-mockup" src="/tshirt-front.svg" alt={`Front view of a ${colour || 'white'} T-shirt`} draggable="false" style={{ filter: garmentFilter[colour] || 'none' }} />
          <div className="shirt-print-area" aria-label="Printable area">
            {image && <img className="shirt-design-image" src={image} alt="Uploaded design, drag to reposition" draggable="false" onPointerDown={(event) => dragStart(event, 'image')} onPointerMove={dragMove} onPointerUp={dragEnd} style={{ left: `${imagePosition.x}%`, top: `${imagePosition.y}%`, width: `${imageScale}%` }} />}
            {text && <span className={`shirt-design-text ${fontFamily}`} onPointerDown={(event) => dragStart(event, 'text')} onPointerMove={dragMove} onPointerUp={dragEnd} style={{ left: `${textPosition.x}%`, top: `${textPosition.y}%`, fontSize: `${fontSize}px`, color: textColor }}>{text}</span>}
          </div>
        </div>
        <div className="preview-hint">Drag your design or text to position</div>
      </div>
      <div className="preview-actions">
        <button type="button" onClick={onReset}><RotateCcw size={14} /> Reset design</button>
        <button type="button" onClick={onClear}><Maximize2 size={14} /> Clear customization</button>
      </div>
      <p className="preview-footnote">Front view · artwork shown within the printable chest area</p>
    </div>
  )
}

