import { Link } from 'react-router-dom'
import { blogPosts } from '../../data/site.js'

export default function BlogSection() {
  return (
    <div className="blog">
      <div className="container">
        <div className="section-header text-center">
          <p>Our Blog</p>
          <h2>Latest news & articles</h2>
        </div>
        <div className="row">
          {blogPosts.map((post, i) => (
            <div className="col-lg-4" key={post.img}>
              <div className="blog-item">
                <div className="blog-img">
                  <img src={post.img} alt="Blog" />
                  <div className="meta-date">
                    <span>{post.day}</span>
                    <strong>{post.month}</strong>
                    <span>{post.year}</span>
                  </div>
                </div>
                <div className="blog-text">
                  <h3>
                    <Link to="/single">Lorem ipsum dolor sit amet</Link>
                  </h3>
                  <p>
                    Lorem ipsum dolor sit amet elit. Pellent iaculis blandit lorem, quis convall diam eleife. Nam in
                    arcu sit amet massa ferment quis enim. Nunc augue velit metus congue eget semper
                  </p>
                </div>
                <div className="blog-meta">
                  <p>
                    <i className="fa fa-user"></i>
                    <a href="#">Admin</a>
                  </p>
                  <p>
                    <i className="fa fa-folder"></i>
                    <a href="#">Web Design</a>
                  </p>
                  <p>
                    <i className="fa fa-comments"></i>
                    <a href="#">{15 + i} Comments</a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
