import { useEffect, useState } from 'react'

const STORAGE_KEY = 'autowash_reservas'

function leerReservas() {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []

  const reservas = JSON.parse(raw)
  if (
    !Array.isArray(reservas) ||
    reservas.some((reserva) => !reserva || typeof reserva !== 'object' || typeof reserva.id !== 'string')
  ) {
    throw new Error('El formato guardado no es válido.')
  }

  return reservas
}

export default function useReservations() {
  const [reservas, setReservas] = useState([])
  const [listo, setListo] = useState(false)
  const [storageReady, setStorageReady] = useState(false)
  const [storageError, setStorageError] = useState('')

  useEffect(() => {
    try {
      setReservas(leerReservas())
      setStorageReady(true)
    } catch {
      setStorageError('No se pudieron cargar las reservas guardadas. No se sobrescribirán los datos existentes.')
    } finally {
      setListo(true)
    }
  }, [])

  useEffect(() => {
    if (!listo || !storageReady) return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas))
    } catch {
      setStorageError('No se pudieron guardar las reservas. Los cambios solo estarán disponibles durante esta sesión.')
      setStorageReady(false)
    }
  }, [reservas, listo, storageReady])

  const crear = (datos) => {
    const nueva = {
      ...datos,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setReservas((prev) => [nueva, ...prev])
    return nueva
  }

  const actualizar = (id, datos) => {
    setReservas((prev) => prev.map((item) => (item.id === id ? { ...item, ...datos } : item)))
  }

  const eliminar = (id) => {
    setReservas((prev) => prev.filter((item) => item.id !== id))
  }

  return { reservas, crear, actualizar, eliminar, storageError }
}
