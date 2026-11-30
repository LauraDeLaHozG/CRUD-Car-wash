import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Service from './pages/Service.jsx'
import Price from './pages/Price.jsx'
import Location from './pages/Location.jsx'
import Blog from './pages/Blog.jsx'
import Single from './pages/Single.jsx'
import Team from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'
import Reservas from './pages/Reservas.jsx'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/price" element={<Price />} />
        <Route path="/location" element={<Location />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/single" element={<Single />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/booking" element={<Reservas />} />
      </Routes>
    </Layout>
  )
}
