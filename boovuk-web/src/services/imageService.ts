// Redimensiona e converte para base64 (substitui escrita de arquivos no Documents do iOS)
export async function resizeAndEncode(
  file: File,
  maxWidth = 400,
  maxHeight = 600,
  quality = 0.85,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)

    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1)
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * ratio)
      canvas.height = Math.round(img.height * ratio)
      canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', quality))
    }

    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Falha ao processar imagem'))
    }

    img.src = url
  })
}

// Baixa URL remota (thumbnail Google Books) e converte para base64
// Espelha [NSData dataWithContentsOfURL:] do iOS
export async function fetchAsBase64(imageUrl: string): Promise<string> {
  const url = imageUrl.replace(/^http:\/\//i, 'https://')
  const res = await fetch(url)
  const blob = await res.blob()
  return new Promise(resolve => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.readAsDataURL(blob)
  })
}
