import { useEffect, useState } from 'react'
import { getCustomizationImage } from '../services/customizationImageStore.js'

export function useCustomizationImage(imageId, fallbackDataUrl = '') {
  const [state, setState] = useState({ url: fallbackDataUrl, missing: false, error: '' })

  useEffect(() => {
    let active = true
    let objectUrl = ''
    if (!imageId) {
      setState({ url: fallbackDataUrl, missing: false, error: '' })
      return undefined
    }
    setState({ url: '', missing: false, error: '' })
    getCustomizationImage(imageId).then((blob) => {
      if (!active) return
      if (!blob) { setState({ url: '', missing: true, error: '' }); return }
      objectUrl = URL.createObjectURL(blob)
      setState({ url: objectUrl, missing: false, error: '' })
    }).catch(() => {
      if (active) setState({ url: '', missing: false, error: 'This design preview is temporarily unavailable.' })
    })
    return () => { active = false; if (objectUrl) URL.revokeObjectURL(objectUrl) }
  }, [imageId, fallbackDataUrl])

  return state
}
