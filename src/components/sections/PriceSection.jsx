import { Link } from 'react-router-dom'
import { plans } from '../../data/site.js'

export default function PriceSection() {
  return (
    <div className="price">
      <div className="container">
        <div className="section-header text-center">
          <p>Washing Plan</p>
          <h2>Choose Your Plan</h2>
        </div>
        <div className="row">
          {plans.map((plan) => (
            <div className="col-md-4" key={plan.name}>
              <div className={`price-item${plan.featured ? ' featured-item' : ''}`}>
                <div className="price-header">
                  <h3>{plan.name}</h3>
                  <h2>
                    <span>$</span>
                    <strong>{plan.price}</strong>
                    <span>.{plan.cents}</span>
                  </h2>
                </div>
                <div className="price-body">
                  <ul>
                    {plan.features.map((f) => (
                      <li key={f.label}>
                        <i className={`far ${f.ok ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                        {f.label}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="price-footer">
                  <Link className="btn btn-custom" to="/reservas">
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
