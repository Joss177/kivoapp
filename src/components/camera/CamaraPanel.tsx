import type { RefObject } from 'react'

interface CamaraPanelProps {
  cameraOn: boolean
  cameraError: string
  videoRef: RefObject<HTMLVideoElement | null>
  onToggleCamera: () => void
}

export function CamaraPanel({ cameraOn, cameraError, videoRef, onToggleCamera }: CamaraPanelProps) {
  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto">
      <div className="mb-7">
        <p
          className="text-xs uppercase tracking-widest mb-1"
          style={{ color: '#F5A800', fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
        >
          Detección en tiempo real
        </p>
        <h2
          className="text-4xl text-white"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: '0.03em' }}
        >
          Cámara
        </h2>
      </div>

      {/* Camera viewport */}
      <div className="relative bg-[#ffffff] border border-[#e0e0e0] rounded overflow-hidden aspect-video mb-4 flex items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover transition-opacity duration-300 ${cameraOn ? 'opacity-100' : 'opacity-0'}`}
        />

        {!cameraOn && !cameraError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full border-2 border-[#e0e0e0] flex items-center justify-center">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M4 9a2 2 0 012-2h2l2-3h8l2 3h2a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V9z" stroke="#666666" strokeWidth="1.5" />
                <circle cx="14" cy="15" r="4" stroke="#666666" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="text-[#666666] text-sm">Cámara apagada</p>
          </div>
        )}

        {cameraOn && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span
              className="text-white text-xs uppercase tracking-widest"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}
            >
              En vivo
            </span>
          </div>
        )}

        {cameraOn && (
          <>
            <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2" style={{ borderColor: '#F5A800' }} />
            <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2" style={{ borderColor: '#F5A800' }} />
            <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2" style={{ borderColor: '#F5A800' }} />
            <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2" style={{ borderColor: '#F5A800' }} />
          </>
        )}
      </div>

      {cameraError && (
        <p className="text-red-400 text-sm border border-red-900 bg-red-950/30 px-3 py-2 rounded mb-4">
          {cameraError}
        </p>
      )}

      <button
        onClick={onToggleCamera}
        className="w-full py-4 rounded font-bold tracking-widest uppercase text-sm transition-all"
        style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 700,
          letterSpacing: '0.15em',
          background: cameraOn ? '#ebebeb' : '#F5A800',
          color: cameraOn ? '#0d0d0d' : '#0d0d0d',
          border: cameraOn ? '1px solid #e0e0e0' : 'none',
        }}
      >
        {cameraOn ? '⏹ Apagar cámara' : '▶ Encender cámara'}
      </button>
    </div>
  )
}
