import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { carouselSlides } from '../../data/site.js'

export default function HeroCarousel() {
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndice((i) => (i + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const slide = carouselSlides[indice]

  return (
    <div className="carousel">
      <div className="container-fluid">
        <div className="carousel-item">
          <div className="carousel-img">
            <img src={slide.img} alt={slide.title} />
          </div>
          <div className="carousel-text">
            <h3>{slide.subtitle}</h3>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
            <Link className="btn btn-custom" to="/service">
              Explore More
            </Link>
          </div>
        </div>
        <div className="owl-nav">
          <button
            type="button"
            className="owl-prev"
            onClick={() => setIndice((i) => (i === 0 ? carouselSlides.length - 1 : i - 1))}
            aria-label="Anterior"
          >
            <i className="fa fa-angle-left"></i>
          </button>
          <button
            type="button"
            className="owl-next"
            onClick={() => setIndice((i) => (i + 1) % carouselSlides.length)}
            aria-label="Siguiente"
          >
            <i className="fa fa-angle-right"></i>
          </button>
        </div>
      </div>
    </div>
  )
}
