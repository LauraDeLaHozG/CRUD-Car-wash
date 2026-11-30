import { Link } from 'react-router-dom'

export default function PageHeader({ title, current }) {
  return (
    <div className="page-header">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2>{title}</h2>
          </div>
          <div className="col-12">
            <Link to="/">Home</Link>
            <a href="#">{current || title}</a>
          </div>
        </div>
      </div>
    </div>
  )
}
