import { useCamera } from '@/hooks/useCamera'
import { ScannerOverlay } from './ScannerOverlay'

interface BarcodeScannerProps {
  onDetected: (isbn: string) => void
  onError: (message: string) => void
}

// React 19: ref como prop direta, sem forwardRef
export function BarcodeScanner({ onDetected, onError }: BarcodeScannerProps) {
  const { videoRef, isScanning } = useCamera({ onDetected, onError })

  return (
    <div className="relative w-full aspect-[3/4] bg-black rounded-2xl overflow-hidden">
      {/* playsInline é obrigatório no iOS Safari */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        muted
        playsInline
      />
      {isScanning && <ScannerOverlay />}
    </div>
  )
}
