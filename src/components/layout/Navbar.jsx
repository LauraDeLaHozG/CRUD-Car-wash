import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [pagesAbierto, setPagesAbierto] = useState(false)
  const [sticky, setSticky] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setAbierto(false)
    setPagesAbierto(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const pagesActivo = ['/blog', '/single', '/team', '/booking', '/reservas'].includes(location.pathname)

  return (
    <div className={`nav-bar${sticky ? ' nav-sticky' : ''}`}>
      <div className="container">
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
          <span className="navbar-brand">MENU</span>
          <button
            type="button"
            className="navbar-toggler"
            onClick={() => setAbierto((v) => !v)}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse justify-content-between${abierto ? ' show' : ''}`}>
            <div className="navbar-nav mr-auto">
              <NavLink to="/" end className="nav-item nav-link">
                Home
              </NavLink>
              <NavLink to="/about" className="nav-item nav-link">
                About
              </NavLink>
              <NavLink to="/service" className="nav-item nav-link">
                Service
              </NavLink>
              <NavLink to="/price" className="nav-item nav-link">
                Price
              </NavLink>
              <NavLink to="/location" className="nav-item nav-link">
                Washing Points
              </NavLink>
              <div className={`nav-item dropdown${pagesAbierto ? ' show' : ''}`}>
                <a
                  href="#"
                  className={`nav-link dropdown-toggle${pagesActivo ? ' active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setPagesAbierto((v) => !v)
                  }}
                >
                  Pages
                </a>
                <div className={`dropdown-menu${pagesAbierto ? ' show' : ''}`}>
                  <Link to="/blog" className="dropdown-item">
                    Blog Grid
                  </Link>
                  <Link to="/single" className="dropdown-item">
                    Detail Page
                  </Link>
                  <Link to="/team" className="dropdown-item">
                    Team Member
                  </Link>
                  <Link to="/reservas" className="dropdown-item">
                    Schedule Booking
                  </Link>
                </div>
              </div>
              <NavLink to="/contact" className="nav-item nav-link">
                Contact
              </NavLink>
              <NavLink to="/reservas" className="nav-item nav-link">
                Reservas
              </NavLink>
            </div>
            <div className="ml-auto">
              <Link className="btn btn-custom" to="/reservas">
                Get Appointment
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
