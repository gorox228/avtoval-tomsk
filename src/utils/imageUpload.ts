/**
 * Reads a user-selected image file and compresses it cleanly to JPEG data URL
 * so it can be stored in localStorage without hitting storage limits quickly.
 */
export function processImageFile(file: File, maxWidth = 1280): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Не удалось прочитать файл изображения'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Выбранный файл не является изображением'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const width = Math.round(img.width * scale)
        const height = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(String(reader.result))
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.84))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  if (!digits) return ''

  let normalized = digits
  if (normalized.startsWith('8')) {
    normalized = '7' + normalized.slice(1)
  } else if (!normalized.startsWith('7')) {
    normalized = '7' + normalized
  }
  normalized = normalized.slice(0, 11)

  const p1 = normalized.slice(1, 4)
  const p2 = normalized.slice(4, 7)
  const p3 = normalized.slice(7, 9)
  const p4 = normalized.slice(9, 11)

  let formatted = '+7'
  if (p1) formatted += ` (${p1}`
  if (p1.length === 3) formatted += ')'
  if (p2) formatted += ` ${p2}`
  if (p3) formatted += `-${p3}`
  if (p4) formatted += `-${p4}`
  return formatted
}
