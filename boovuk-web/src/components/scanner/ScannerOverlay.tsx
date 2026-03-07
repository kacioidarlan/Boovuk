export function ScannerOverlay() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Escurecimento das bordas */}
      <div className="absolute inset-0 bg-black/50" />
      {/* Retículo de mira */}
      <div className="relative w-64 h-40">
        <div className="absolute inset-0 bg-transparent" />
        {/* Cantos */}
        {[
          'top-0 left-0 border-t-2 border-l-2 rounded-tl',
          'top-0 right-0 border-t-2 border-r-2 rounded-tr',
          'bottom-0 left-0 border-b-2 border-l-2 rounded-bl',
          'bottom-0 right-0 border-b-2 border-r-2 rounded-br',
        ].map((cls, i) => (
          <div key={i} className={`absolute w-8 h-8 border-blue-400 ${cls}`} />
        ))}
        {/* Linha de scan animada */}
        <div className="absolute left-2 right-2 h-0.5 bg-blue-400/80 top-1/2 animate-pulse" />
      </div>
      <p className="absolute bottom-8 text-white/80 text-sm">Aponte para o código de barras</p>
    </div>
  )
}
