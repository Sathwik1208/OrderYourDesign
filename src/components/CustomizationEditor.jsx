import { useEffect, useRef, useState } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'

const MAX_IMAGE_BYTES = 20 * 1024 * 1024
const ACCEPTED_TYPES = ['image/png', 'image/jpeg']

export function CustomizationEditor({ image, onImageChange, imageScale, onImageScaleChange, text, onTextChange, fontSize, onFontSizeChange, textColor, onTextColorChange, fontFamily, onFontFamilyChange }) {
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!image && inputRef.current) inputRef.current.value = ''
  }, [image])

  function handleFile(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Choose a PNG, JPG or JPEG image.')
      event.target.value = ''
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError('Choose an image smaller than 20 MB.')
      event.target.value = ''
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      onImageChange(typeof reader.result === 'string' ? reader.result : '')
      setError('')
    }
    reader.onerror = () => setError('That image could not be read. Try another file.')
    reader.readAsDataURL(file)
  }

  function removeImage() {
    onImageChange('')
    setError('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <section className="customization-editor" aria-labelledby="customize-heading">
      <h2 id="customize-heading">Make it yours</h2>
      <label className="editor-label" htmlFor="design-upload">Your design <span>Optional · PNG or JPG, up to 20 MB</span></label>
      <input ref={inputRef} id="design-upload" className="file-input" type="file" accept="image/png,image/jpeg,.png,.jpg,.jpeg" onChange={handleFile} />
      {image ? (
        <div className="upload-status"><span>Design added to preview</span><button type="button" onClick={removeImage}><Trash2 size={14} /> Remove</button><button type="button" onClick={() => inputRef.current?.click()}>Replace</button></div>
      ) : <button className="upload-button" type="button" onClick={() => inputRef.current?.click()}><ImagePlus size={17} /> Upload your design</button>}
      {error && <p className="field-error" role="alert">{error}</p>}
      {image && <label className="range-control" htmlFor="design-scale">Design size <span>{imageScale}%</span><input id="design-scale" type="range" min="18" max="55" value={imageScale} onChange={(event) => onImageScaleChange(Number(event.target.value))} /></label>}
      <label className="editor-label" htmlFor="custom-text">Add text <span>Optional · drag text on the shirt to position</span></label>
      <input id="custom-text" className="text-input" type="text" maxLength="40" placeholder="Type something personal" value={text} onChange={(event) => onTextChange(event.target.value)} />
      <div className="text-controls">
        <label>Text size<select value={fontSize} onChange={(event) => onFontSizeChange(Number(event.target.value))}><option value="14">Small</option><option value="18">Medium</option><option value="24">Large</option><option value="30">Extra large</option></select></label>
        <label>Font style<select value={fontFamily} onChange={(event) => onFontFamilyChange(event.target.value)}><option value="font-clean">Clean</option><option value="font-serif">Serif</option><option value="font-script">Soft script</option></select></label>
        <label>Text colour<input aria-label="Text colour" type="color" value={textColor} onChange={(event) => onTextColorChange(event.target.value)} /></label>
      </div>
    </section>
  )
}


