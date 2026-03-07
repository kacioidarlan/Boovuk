// Espelha AKSViewControllerDigitalizarISBN — lifecycle da câmera com AVCaptureSession
import { useEffect, useRef, useState, useCallback } from 'react'
import { BrowserMultiFormatReader, type IScannerControls } from '@zxing/browser'

interface UseCameraOptions {
  onDetected: (isbn: string) => void
  onError: (message: string) => void
}

export function useCamera({ onDetected, onError }: UseCameraOptions) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const detectedRef = useRef(false) // espelha _isRunning = false após primeira detecção
  const [isScanning, setIsScanning] = useState(false)

  const stopScanning = useCallback(() => {
    controlsRef.current?.stop()
    controlsRef.current = null
    setIsScanning(false)
  }, [])

  const startScanning = useCallback(async () => {
    if (!videoRef.current || detectedRef.current) return

    try {
      const reader = new BrowserMultiFormatReader()
      setIsScanning(true)

      // decodeFromVideoDevice retorna Promise<IScannerControls>
      const controls = await reader.decodeFromVideoDevice(
        undefined, // câmera traseira por padrão no mobile
        videoRef.current,
        result => {
          if (!result || detectedRef.current) return
          const text = result.getText()
          // Filtra EAN-13 e EAN-8 — mesmos formatos do iOS (AVMetadataObjectTypeEAN13Code/EAN8Code)
          if (text.length === 13 || text.length === 8) {
            detectedRef.current = true
            stopScanning()
            onDetected(text)
          }
        },
      )

      controlsRef.current = controls
    } catch {
      onError('Câmera não disponível ou acesso negado.')
      setIsScanning(false)
    }
  }, [onDetected, onError, stopScanning])

  // Auto-start/stop espelhando viewWillAppear / viewWillDisappear
  useEffect(() => {
    detectedRef.current = false
    startScanning()
    return () => stopScanning()
  }, [startScanning, stopScanning])

  return { videoRef, isScanning, stopScanning }
}
