import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [form, setForm] = useState({ name: '', email: '' })

  const onSubmit = (e) => {
    e.preventDefault()
    setForm({ name: '', email: '' })
    alert('Thanks for subscribing!')
  }

  return (
    <div className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="footer-contact">
              <h2>Get In Touch</h2>
              <p>
                <i className="fa fa-map-marker-alt"></i>123 Street, New York, USA
              </p>
              <p>
                <i className="fa fa-phone-alt"></i>+012 345 67890
              </p>
              <p>
                <i className="fa fa-envelope"></i>info@example.com
              </p>
              <div className="footer-social">
                <a className="btn" href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a className="btn" href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a className="btn" href="#">
                  <i className="fab fa-youtube"></i>
                </a>
                <a className="btn" href="#">
                  <i className="fab fa-instagram"></i>
                </a>
                <a className="btn" href="#">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Popular Links</h2>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/service">Our Service</Link>
              <Link to="/location">Service Points</Link>
              <Link to="/price">Pricing Plan</Link>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Useful Links</h2>
              <a href="#">Terms of use</a>
              <a href="#">Privacy policy</a>
              <a href="#">Cookies</a>
              <a href="#">Help</a>
              <a href="#">FQAs</a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="footer-newsletter">
              <h2>Newsletter</h2>
              <form onSubmit={onSubmit}>
                <input
                  className="form-control"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  className="form-control"
                  placeholder="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
                <button className="btn btn-custom" type="submit">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="container copyright">
        <p>
          &copy; <a href="#">AutoWash</a>, All Right Reserved. Designed By{' '}
          <a href="https://htmlcodex.com">HTML Codex</a>
        </p>
      </div>
    </div>
  )
}
