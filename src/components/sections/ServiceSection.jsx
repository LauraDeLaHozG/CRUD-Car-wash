import { services } from '../../data/site.js'

export default function ServiceSection() {
  return (
    <div className="service">
      <div className="container">
        <div className="section-header text-center">
          <p>What We Do?</p>
          <h2>Premium Washing Services</h2>
        </div>
        <div className="row">
          {services.map((item) => (
            <div className="col-lg-3 col-md-6" key={item.title + item.icon}>
              <div className="service-item">
                <i className={item.icon}></i>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
