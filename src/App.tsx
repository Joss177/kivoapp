import { useState, useEffect, useRef } from 'react'
import kivoLogo from '@/imports/WhatsApp_Image_2026-07-25_at_9.13.57_PM.jpeg'
import { AuthScreen } from './components/auth/AuthScreen'
import { Header } from './components/layout/Header'
import { BottomNav } from './components/layout/BottomNav'
import { InicioPanel } from './components/panel/InicioPanel'
import { CamaraPanel } from './components/camera/CamaraPanel'
import type { BoxCounts } from './types'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [activeNav, setActiveNav] = useState<'inicio' | 'camara'>('inicio')

  // boxes se actualizará más adelante con los datos que envíe el Arduino
  const [boxes, setBoxes] = useState<BoxCounts>({ small: 0, medium: 2, large: 4 })
  void setBoxes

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
        {activeNav === 'inicio' && <InicioPanel boxes={boxes} />}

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
