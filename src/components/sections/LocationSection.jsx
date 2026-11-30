import { useState } from 'react'
import { washingPoints } from '../../data/site.js'
import useReservations from '../../hooks/useReservations.js'

export default function LocationSection() {
  const { crear } = useReservations()
  const [form, setForm] = useState({ nombre: '', email: '', notas: '' })
  const [ok, setOk] = useState('')

  const onSubmit = (e) => {
    e.preventDefault()
    crear({
      nombre: form.nombre,
      email: form.email,
      telefono: '',
      vehiculo: '',
      placa: '',
      servicio: 'Basic Cleaning',
      sucursal: 'Car Washing Point 1',
      fecha: '',
      hora: '',
      notas: form.notas,
    })
    setForm({ nombre: '', email: '', notas: '' })
    setOk('Request sent. You can manage it in Reservas.')
    setTimeout(() => setOk(''), 4000)
  }

  return (
    <div className="location">
      <div className="container">
        <div className="row">
          <div className="col-lg-7">
            <div className="section-header text-left">
              <p>Washing Points</p>
              <h2>Car Washing & Care Points</h2>
            </div>
            <div className="row">
              {washingPoints.map((punto, i) => (
                <div className="col-md-6" key={`${punto.address}-${i}`}>
                  <div className="location-item">
                    <i className="fa fa-map-marker-alt"></i>
                    <div className="location-text">
                      <h3>{punto.name}</h3>
                      <p>{punto.address}</p>
                      <p>
                        <strong>Call:</strong>
                        {punto.phone}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-5">
            <div className="location-form">
              <h3>Request for a car wash</h3>
              <form onSubmit={onSubmit}>
                <div className="control-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  />
                </div>
                <div className="control-group">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="control-group">
                  <textarea
                    className="form-control"
                    placeholder="Description"
                    required
                    value={form.notas}
                    onChange={(e) => setForm({ ...form, notas: e.target.value })}
                  ></textarea>
                </div>
                <div>
                  <button className="btn btn-custom" type="submit">
                    Send Request
                  </button>
                </div>
                {ok && <p className="reserva-ok">{ok}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
