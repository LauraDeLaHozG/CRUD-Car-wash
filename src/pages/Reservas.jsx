import { useEffect, useState } from 'react'
import PageHeader from '../components/layout/PageHeader.jsx'
import ReservationForm from '../components/reservas/ReservationForm.jsx'
import ReservationTable from '../components/reservas/ReservationTable.jsx'
import useReservations from '../hooks/useReservations.js'

export default function Reservas() {
  const { reservas, crear, actualizar, eliminar, storageError } = useReservations()
  const [editando, setEditando] = useState(null)
  const [mensaje, setMensaje] = useState('')

  useEffect(() => {
    if (!mensaje) return undefined

    const timeout = setTimeout(() => setMensaje(''), 3500)
    return () => clearTimeout(timeout)
  }, [mensaje])

  const mostrar = (texto) => {
    setMensaje(texto)
  }

  const guardar = (datos) => {
    if (editando) {
      actualizar(editando.id, datos)
      setEditando(null)
      mostrar('Reserva actualizada.')
      return
    }
    crear(datos)
    mostrar('Reserva registrada.')
  }

  return (
    <>
      <PageHeader title="Booking" current="Reservas" />
      <div className="location reservas-page">
        <div className="container">
          <div className="section-header text-center">
            <p>Schedule Booking</p>
            <h2>Gestiona tus reservas de lavado</h2>
          </div>
          {storageError && <div className="alert alert-warning" role="alert">{storageError}</div>}
          {mensaje && <div className="reserva-ok text-center" role="status" aria-live="polite">{mensaje}</div>}
          <div className="row">
            <div className="col-lg-5">
              <div className="location-form reserva-panel">
                <h3>{editando ? 'Editar reserva' : 'Registrar reserva'}</h3>
                <ReservationForm
                  inicial={editando}
                  onGuardar={guardar}
                  onCancelar={() => setEditando(null)}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="reserva-panel reserva-lista">
                <h3>Reservas registradas</h3>
                <ReservationTable
                  reservas={reservas}
                  onEditar={(item) => {
                    setEditando(item)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  onEliminar={(id) => {
                    eliminar(id)
                    if (editando?.id === id) setEditando(null)
                    mostrar('Reserva eliminada.')
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
