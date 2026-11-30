export const services = [
  { icon: 'flaticon-car-wash-1', title: 'Exterior Washing', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-car-wash', title: 'Interior Washing', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-vacuum-cleaner', title: 'Vacuum Cleaning', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-seat', title: 'Seats Washing', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-car-service', title: 'Window Wiping', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-car-service-2', title: 'Wet Cleaning', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-car-wash', title: 'Oil Changing', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
  { icon: 'flaticon-brush-1', title: 'Brake Reparing', text: 'Lorem ipsum dolor sit amet elit. Phase nec preti facils ornare velit non metus tortor' },
]

export const plans = [
  {
    name: 'Basic Cleaning',
    price: '25',
    cents: '99',
    featured: false,
    features: [
      { ok: true, label: 'Seats Washing' },
      { ok: true, label: 'Vacuum Cleaning' },
      { ok: true, label: 'Exterior Cleaning' },
      { ok: false, label: 'Interior Wet Cleaning' },
      { ok: false, label: 'Window Wiping' },
    ],
  },
  {
    name: 'Premium Cleaning',
    price: '35',
    cents: '99',
    featured: true,
    features: [
      { ok: true, label: 'Seats Washing' },
      { ok: true, label: 'Vacuum Cleaning' },
      { ok: true, label: 'Exterior Cleaning' },
      { ok: true, label: 'Interior Wet Cleaning' },
      { ok: false, label: 'Window Wiping' },
    ],
  },
  {
    name: 'Complex Cleaning',
    price: '49',
    cents: '99',
    featured: false,
    features: [
      { ok: true, label: 'Seats Washing' },
      { ok: true, label: 'Vacuum Cleaning' },
      { ok: true, label: 'Exterior Cleaning' },
      { ok: true, label: 'Interior Wet Cleaning' },
      { ok: true, label: 'Window Wiping' },
    ],
  },
]

export const washingPoints = [
  { name: 'Car Washing Point', address: '123 Street, New York, USA', phone: '+012 345 6789' },
  { name: 'Car Washing Point', address: '45 Broadway, New York, USA', phone: '+012 345 6790' },
  { name: 'Car Washing Point', address: '78 Queens Ave, New York, USA', phone: '+012 345 6791' },
  { name: 'Car Washing Point', address: '22 Brooklyn Rd, New York, USA', phone: '+012 345 6792' },
]

export const teamMembers = [
  { img: '/img/team-1.jpg', name: 'Donald John', role: 'Engineer' },
  { img: '/img/team-2.jpg', name: 'Adam Phillips', role: 'Engineer' },
  { img: '/img/team-3.jpg', name: 'Thomas Olsen', role: 'Worker' },
  { img: '/img/team-4.jpg', name: 'James Alien', role: 'Worker' },
]

export const testimonials = [
  { img: '/img/testimonial-1.jpg', name: 'Client Name', role: 'Profession', text: 'Lorem ipsum dolor sit amet elit. Phasel preti mi facilis ornare velit non vulputa. Aliqu metus tortor auctor gravid' },
  { img: '/img/testimonial-2.jpg', name: 'Client Name', role: 'Profession', text: 'Lorem ipsum dolor sit amet elit. Phasel preti mi facilis ornare velit non vulputa. Aliqu metus tortor auctor gravid' },
  { img: '/img/testimonial-3.jpg', name: 'Client Name', role: 'Profession', text: 'Lorem ipsum dolor sit amet elit. Phasel preti mi facilis ornare velit non vulputa. Aliqu metus tortor auctor gravid' },
  { img: '/img/testimonial-4.jpg', name: 'Client Name', role: 'Profession', text: 'Lorem ipsum dolor sit amet elit. Phasel preti mi facilis ornare velit non vulputa. Aliqu metus tortor auctor gravid' },
]

export const blogPosts = [
  { img: '/img/blog-1.jpg', day: '01', month: 'Jan', year: '2045' },
  { img: '/img/blog-2.jpg', day: '01', month: 'Jan', year: '2045' },
  { img: '/img/blog-3.jpg', day: '01', month: 'Jan', year: '2045' },
]

export const carouselSlides = [
  {
    img: '/img/carousel-1.jpg',
    subtitle: 'Washing & Detailing',
    title: 'Keep your Car Newer',
    text: 'Lorem ipsum dolor sit amet elit. Phasellus ut mollis mauris. Vivamus egestas eleifend dui ac',
  },
  {
    img: '/img/carousel-2.jpg',
    subtitle: 'Washing & Detailing',
    title: 'Quality service for you',
    text: 'Morbi sagittis turpis id suscipit feugiat. Suspendisse eu augue urna. Morbi sagittis orci sodales',
  },
  {
    img: '/img/carousel-3.jpg',
    subtitle: 'Washing & Detailing',
    title: 'Exterior & Interior Washing',
    text: 'Sed ultrices, est eget feugiat accumsan, dui nibh egestas tortor, ut rhoncus nibh ligula euismod quam',
  },
]

export const servicioOpciones = ['Basic Cleaning', 'Premium Cleaning', 'Complex Cleaning']
export const sucursalOpciones = washingPoints.map((p, i) => `${p.name} ${i + 1}`)
