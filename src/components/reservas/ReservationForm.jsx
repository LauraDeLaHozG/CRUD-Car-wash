import { useEffect, useState } from 'react'
import { servicioOpciones, sucursalOpciones } from '../../data/site.js'

const vacio = {
  nombre: '',
  email: '',
  telefono: '',
  vehiculo: '',
  placa: '',
  servicio: servicioOpciones[0],
  sucursal: sucursalOpciones[0],
  fecha: '',
  hora: '',
  notas: '',
}

export default function ReservationForm({ inicial, onGuardar, onCancelar }) {
  const [form, setForm] = useState(vacio)

  useEffect(() => {
    setForm(inicial ? { ...vacio, ...inicial } : vacio)
  }, [inicial])

  const cambiar = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    onGuardar(form)
    if (!inicial) setForm(vacio)
  }

  const editando = Boolean(inicial)

  return (
    <form className="reserva-form" onSubmit={onSubmit}>
      <div className="row">
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="nombre">Nombre</label>
            <input id="nombre" name="nombre" className="form-control" required value={form.nombre} onChange={cambiar} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="form-control" required value={form.email} onChange={cambiar} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="telefono">Teléfono</label>
            <input id="telefono" name="telefono" className="form-control" required value={form.telefono} onChange={cambiar} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="vehiculo">Vehículo</label>
            <input
              id="vehiculo"
              name="vehiculo"
              className="form-control"
              placeholder="Marca y modelo"
              required
              value={form.vehiculo}
              onChange={cambiar}
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="placa">Placa</label>
            <input id="placa" name="placa" className="form-control" required value={form.placa} onChange={cambiar} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="servicio">Servicio</label>
            <select id="servicio" name="servicio" className="form-control" value={form.servicio} onChange={cambiar}>
              {servicioOpciones.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="control-group">
            <label htmlFor="sucursal">Punto de lavado</label>
            <select id="sucursal" name="sucursal" className="form-control" value={form.sucursal} onChange={cambiar}>
              {sucursalOpciones.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-md-3">
          <div className="control-group">
            <label htmlFor="fecha">Fecha</label>
            <input id="fecha" name="fecha" type="date" className="form-control" required value={form.fecha} onChange={cambiar} />
          </div>
        </div>
        <div className="col-md-3">
          <div className="control-group">
            <label htmlFor="hora">Hora</label>
            <input id="hora" name="hora" type="time" className="form-control" required value={form.hora} onChange={cambiar} />
          </div>
        </div>
        <div className="col-12">
          <div className="control-group">
            <label htmlFor="notas">Notas</label>
            <textarea id="notas" name="notas" className="form-control" rows="3" value={form.notas} onChange={cambiar}></textarea>
          </div>
        </div>
      </div>
      <div className="reserva-form-actions">
        <button className="btn btn-custom" type="submit">
          {editando ? 'Actualizar reserva' : 'Registrar reserva'}
        </button>
        {editando && (
          <button className="btn btn-cancel" type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
