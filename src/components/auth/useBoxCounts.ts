import { useEffect, useState } from 'react'
import { API_URL } from './config'
import type { BoxCounts } from '../../types'

const VACIO: BoxCounts = { small: 0, medium: 0, large: 0 }

export function useBoxCounts(intervaloMs: number = 5000) {
  const [boxes, setBoxes] = useState<BoxCounts>(VACIO)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    async function cargarConteos() {
      try {
        const respuesta = await fetch(`${API_URL}/cajas/conteo-tamano`)
        if (!respuesta.ok) throw new Error('Respuesta no valida del servidor')
        const datos = await respuesta.json()
        if (activo) {
          setBoxes(datos)
          setError('')
        }
      } catch (err) {
        if (activo) setError('No se pudo conectar con el servidor')
      } finally {
        if (activo) setCargando(false)
      }
    }

    cargarConteos()
    const intervalo = setInterval(cargarConteos, intervaloMs)

    return () => {
      activo = false
      clearInterval(intervalo)
    }
  }, [intervaloMs])

  return { boxes, cargando, error }
}