const DATABASE_NAME = 'oyd-customization-images'
const DATABASE_VERSION = 1
const STORE_NAME = 'images'
const MAX_EDGE = 1800

let databasePromise

function openDatabase() {
  if (!('indexedDB' in window)) return Promise.reject(new Error('This browser does not support IndexedDB image storage.'))
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION)
      request.onupgradeneeded = () => {
        const database = request.result
        if (!database.objectStoreNames.contains(STORE_NAME)) database.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error || new Error('Could not open image storage.'))
      request.onblocked = () => reject(new Error('Image storage is busy in another tab. Close the other OYD tab and retry.'))
    }).catch((error) => { databasePromise = null; throw error })
  }
  return databasePromise
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('Image storage request failed.'))
  })
}

async function dataUrlToBlob(dataUrl) {
  const response = await fetch(dataUrl)
  if (!response.ok) throw new Error('Could not read the uploaded design.')
  return response.blob()
}

function canvasBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not optimize the uploaded design.')), type, quality))
}

async function optimizeImage(blob) {
  let bitmap
  try {
    bitmap = await createImageBitmap(blob)
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height))
    if (scale === 1 && blob.size < 1_500_000) return blob
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d', { alpha: blob.type === 'image/png' })
    if (!context) throw new Error('Image optimization is unavailable in this browser.')
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const type = blob.type === 'image/png' ? 'image/png' : 'image/jpeg'
    return await canvasBlob(canvas, type, type === 'image/png' ? undefined : 0.9)
  } catch (error) {
    if (error instanceof Error && error.message.includes('optimization')) throw error
    // Keep the original if the browser cannot decode it for optimization; it can still be stored as a Blob.
    return blob
  } finally {
    bitmap?.close?.()
  }
}

export async function getCustomizationImage(imageId) {
  if (!imageId) return null
  const database = await openDatabase()
  const transaction = database.transaction(STORE_NAME, 'readonly')
  const record = await requestResult(transaction.objectStore(STORE_NAME).get(imageId))
  return record?.blob || null
}

export async function saveCustomizationImage(dataUrl, existingId = null) {
  if (!dataUrl) return null
  if (existingId && await getCustomizationImage(existingId)) return existingId
  const blob = await optimizeImage(await dataUrlToBlob(dataUrl))
  const id = window.crypto?.randomUUID?.() || `oyd-image-${Date.now()}-${Math.random().toString(16).slice(2)}`
  const database = await openDatabase()
  const transaction = database.transaction(STORE_NAME, 'readwrite')
  transaction.objectStore(STORE_NAME).put({ id, blob, type: blob.type, savedAt: Date.now() })
  await new Promise((resolve, reject) => {
    transaction.oncomplete = resolve
    transaction.onerror = () => reject(transaction.error || new Error('Could not save the uploaded design.'))
    transaction.onabort = () => reject(transaction.error || new Error('Image storage was interrupted.'))
  })
  return id
}

export async function deleteCustomizationImage(imageId) {
  if (!imageId) return
  const database = await openDatabase()
  const transaction = database.transaction(STORE_NAME, 'readwrite')
  transaction.objectStore(STORE_NAME).delete(imageId)
  await new Promise((resolve, reject) => {
    transaction.oncomplete = resolve
    transaction.onerror = () => reject(transaction.error || new Error('Could not remove an unused design image.'))
    transaction.onabort = () => reject(transaction.error || new Error('Image removal was interrupted.'))
  })
}
