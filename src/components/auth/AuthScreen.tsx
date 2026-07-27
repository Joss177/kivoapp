import { useState } from 'react'
import { Field } from './Field'
import { AuthBtn } from './AuthBtn'
import { ErrorMsg } from './ErrorMsg'
import { API_URL } from './config'

interface AuthScreenProps {
  logo: string
  onLogin: (username: string) => void
  onRegister: (username: string) => void
}

export function AuthScreen({ logo, onLogin, onRegister }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [regName, setRegName] = useState('')
  const [regUser, setRegUser] = useState('')
  const [regPass, setRegPass] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!username.trim() || !password.trim()) {
      setError('Completa todos los campos')
      return
    }

    setError('')
    setLoading(true)

    try {
      const respuesta = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          usuario: username,
          contrasena: password,
        }),
      })

      const datos = await respuesta.json()

      if (!respuesta.ok) {
        // 401: usuario/contraseña incorrectos, 403: usuario deshabilitado
        setError(datos.detail || 'No se pudo iniciar sesion')
        setLoading(false)
        return
      }

      // Guarda el token para usarlo despues en llamadas protegidas
      localStorage.setItem('token', datos.access_token)
      localStorage.setItem('usuario', datos.usuario)
      localStorage.setItem('nombre', datos.nombre)

      setLoading(false)
      onLogin(datos.usuario)
    } catch (err) {
      setLoading(false)
      setError('No se pudo conectar con el servidor. ¿Esta corriendo el backend?')
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!regName.trim() || !regUser.trim() || !regPass.trim()) {
      setError('Completa todos los campos')
      return
    }

    setError('')
    setLoading(true)

    try {
      const respuesta = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: regName,
          usuario: regUser,
          contrasena: regPass,
        }),
      })

      const datos = await respuesta.json()

      if (!respuesta.ok) {
        setError(datos.detail || 'No se pudo crear la cuenta')
        setLoading(false)
        return
      }

      setLoading(false)
      onRegister(datos.usuario)
    } catch (err) {
      setLoading(false)
      setError('No se pudo conectar con el servidor. ¿Esta corriendo el backend?')
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col items-center justify-center px-4">
      {/* KIVO Logo */}
      <div className="mb-8 flex flex-col items-center">
        <img
          src={logo}
          alt="KIVO – Clasificación Inteligente de Cajas"
          className="w-40 h-auto object-contain"
        />
      </div>

      <div className="w-full max-w-sm">
        {/* Tab switcher */}
        <div className="flex mb-5 border border-[#e0e0e0] rounded overflow-hidden">
          <button
            onClick={() => { setMode('login'); setError('') }}
            className="flex-1 py-3 text-sm tracking-widest uppercase transition-colors"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              background: mode === 'login' ? '#F5A800' : '#ffffff',
              color: mode === 'login' ? '#0d0d0d' : '#888888',
            }}
          >
            Ingresar
          </button>
          <button
            onClick={() => { setMode('register'); setError('') }}
            className="flex-1 py-3 text-sm tracking-widest uppercase transition-colors"
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              background: mode === 'register' ? '#F5A800' : '#ffffff',
              color: mode === 'register' ? '#0d0d0d' : '#888888',
            }}
          >
            Registrarse
          </button>
        </div>

        {/* Card */}
        <div className="bg-[#ffffff] border border-[#e0e0e0] p-6 rounded">
          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="mb-1">
                <h1
                  className="text-2xl text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: '0.05em' }}
                >
                  Bienvenido de vuelta
                </h1>
                <p className="text-[#666666] text-sm mt-1">Ingresa tus credenciales para continuar</p>
              </div>

              <Field label="Usuario">
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="tu_usuario"
                  className="auth-input"
                  disabled={loading}
                />
              </Field>

              <Field label="Contraseña">
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="auth-input"
                  disabled={loading}
                />
              </Field>

              {error && <ErrorMsg msg={error} />}

              <AuthBtn label={loading ? 'Entrando...' : 'Entrar'} />
            </form>
          ) : (
            <form onSubmit={handleRegister} className="flex flex-col gap-4">
              <div className="mb-1">
                <h1
                  className="text-2xl text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: '0.05em' }}
                >
                  Crear cuenta
                </h1>
                <p className="text-[#666666] text-sm mt-1">Regístrate para comenzar a clasificar cajas</p>
              </div>

              <Field label="Nombre completo">
                <input
                  type="text"
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  placeholder="Juan García"
                  className="auth-input"
                  disabled={loading}
                />
              </Field>

              <Field label="Usuario">
                <input
                  type="text"
                  value={regUser}
                  onChange={e => setRegUser(e.target.value)}
                  placeholder="juan_garcia"
                  className="auth-input"
                  disabled={loading}
                />
              </Field>

              <Field label="Contraseña">
                <input
                  type="password"
                  value={regPass}
                  onChange={e => setRegPass(e.target.value)}
                  placeholder="••••••••"
                  className="auth-input"
                  disabled={loading}
                />
              </Field>

              {error && <ErrorMsg msg={error} />}

              <AuthBtn label={loading ? 'Creando cuenta...' : 'Crear cuenta'} />
            </form>
          )}
        </div>
      </div>
    </div>
  )
}