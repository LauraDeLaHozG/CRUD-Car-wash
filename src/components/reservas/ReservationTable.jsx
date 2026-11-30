export default function ReservationTable({ reservas, onEditar, onEliminar }) {
  if (!reservas.length) {
    return <p className="reserva-vacio">No hay reservas registradas.</p>
  }

  return (
    <div className="table-responsive reserva-tabla">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Vehículo</th>
            <th>Servicio</th>
            <th>Punto</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reservas.map((r) => (
            <tr key={r.id}>
              <td>
                <strong>{r.nombre}</strong>
                <br />
                <small>{r.email}</small>
                <br />
                <small>{r.telefono}</small>
              </td>
              <td>
                {r.vehiculo || '—'}
                <br />
                <small>{r.placa || '—'}</small>
              </td>
              <td>{r.servicio}</td>
              <td>{r.sucursal}</td>
              <td>{r.fecha || '—'}</td>
              <td>{r.hora || '—'}</td>
              <td className="reserva-acciones">
                <button type="button" className="btn btn-edit" onClick={() => onEditar(r)}>
                  Editar
                </button>
                <button
                  type="button"
                  className="btn btn-delete"
                  onClick={() => {
                    if (window.confirm('¿Eliminar esta reserva?')) onEliminar(r.id)
                  }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
