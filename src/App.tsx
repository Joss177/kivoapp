import { useState, useEffect, useRef } from 'react'
import kivoLogo from '@/imports/WhatsApp_Image_2026-07-25_at_9.13.57_PM.jpeg'
import { AuthScreen } from './components/auth/AuthScreen'
import { Header } from './components/layout/Header'
import { BottomNav } from './components/layout/BottomNav'
import { InicioPanel } from './components/panel/InicioPanel'
import { CamaraPanel } from './components/camera/CamaraPanel'
import { useBoxCounts } from './components/auth/useBoxCounts'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [activeNav, setActiveNav] = useState<'inicio' | 'camara'>('inicio')

  // Trae los conteos reales del backend, actualizandose cada 5 segundos
  const { boxes, error: boxesError } = useBoxCounts()

  const [cameraOn, setCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const handleAuthSuccess = (user: string) => {
    setUsername(user)
    setLoggedIn(true)
    setActiveNav('inicio')
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setCameraOn(false)
  }

  const startCamera = async () => {
    setCameraError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCameraOn(true)
    } catch {
      setCameraError('No se pudo acceder a la cámara. Verifica los permisos.')
    }
  }

  const toggleCamera = () => {
    if (cameraOn) stopCamera()
    else startCamera()
  }

  useEffect(() => {
    return () => stopCamera()
  }, [])

  const handleLogout = () => {
    stopCamera()
    setLoggedIn(false)
    setUsername('')
    setActiveNav('inicio')
  }

  // ── AUTH SCREENS ──────────────────────────────────────────────
  if (!loggedIn) {
    return (
      <AuthScreen
        logo={kivoLogo}
        onLogin={handleAuthSuccess}
        onRegister={handleAuthSuccess}
      />
    )
  }

  // ── MAIN APP ──────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <Header logo={kivoLogo} username={username} onLogout={handleLogout} />

      <main className="flex-1 overflow-auto">
        {activeNav === 'inicio' && (
          <>
            {boxesError && (
              <p className="text-center text-red-600 text-sm pt-2">{boxesError}</p>
            )}
            <InicioPanel boxes={boxes} />
          </>
        )}

        {activeNav === 'camara' && (
          <CamaraPanel
            cameraOn={cameraOn}
            cameraError={cameraError}
            videoRef={videoRef}
            onToggleCamera={toggleCamera}
          />
        )}
      </main>

      <BottomNav activeNav={activeNav} onChange={setActiveNav} cameraOn={cameraOn} />
    </div>
  )
}