const facts = [
  { icon: 'fa fa-map-marker-alt', value: '25', label: 'Service Points' },
  { icon: 'fa fa-user', value: '350', label: 'Engineers & Workers' },
  { icon: 'fa fa-users', value: '1500', label: 'Happy Clients' },
  { icon: 'fa fa-check', value: '5000', label: 'Projects Completed' },
]

export default function FactsSection() {
  return (
    <div className="facts" style={{ backgroundImage: "url('/img/page-header.jpg')" }}>
      <div className="container">
        <div className="row">
          {facts.map((item) => (
            <div className="col-lg-3 col-md-6" key={item.label}>
              <div className="facts-item">
                <i className={item.icon}></i>
                <div className="facts-text">
                  <h3>{item.value}</h3>
                  <p>{item.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
