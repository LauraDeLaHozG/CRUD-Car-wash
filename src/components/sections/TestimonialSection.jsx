import { useEffect, useState } from 'react'
import { testimonials } from '../../data/site.js'

export default function TestimonialSection() {
  const [inicio, setInicio] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setInicio((i) => (i + 1) % testimonials.length)
    }, 4500)
    return () => clearInterval(id)
  }, [])

  const visibles = [0, 1, 2].map((offset) => testimonials[(inicio + offset) % testimonials.length])

  return (
    <div className="testimonial">
      <div className="container">
        <div className="section-header text-center">
          <p>Testimonial</p>
          <h2>What our clients say</h2>
        </div>
        <div className="row">
          {visibles.map((item, i) => (
            <div className="col-lg-4" key={`${item.img}-${i}`}>
              <div className="testimonial-item">
                <img src={item.img} alt={item.name} />
                <div className="testimonial-text">
                  <h3>{item.name}</h3>
                  <h4>{item.role}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
