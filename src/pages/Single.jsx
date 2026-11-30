import { Link } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader.jsx'

export default function Single() {
  return (
    <>
      <PageHeader title="Detail Page" current="Detail" />
      <div className="single">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="single-content">
                <img src="/img/single.jpg" alt="Detail" />
                <h2>Lorem ipsum dolor sit amet</h2>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer molestie, lorem eu eleifend bibendum,
                  augue purus mollis sapien, non rhoncus eros leo in nunc. Donec a nulla vel turpis consectetur tempor ac
                  vel justo.
                </p>
                <p>
                  Mauris eu pulvinar tellus, eu luctus nisl. Pellentesque suscipit mi eu varius pulvinar. Aenean
                  vulputate, massa eget elementum finibus, ipsum arcu commodo est, ut mattis eros orci ac risus.
                </p>
                <h3>Lorem ipsum dolor sit amet</h3>
                <p>
                  Vestibulum sit amet ullamcorper sem. Integer hendrerit elit eget purus sodales maximus. Quisque ac
                  nulla arcu. Morbi venenatis arcu ac arcu cursus pharetra.
                </p>
              </div>
              <div className="single-tags">
                <a href="#">National</a>
                <a href="#">International</a>
                <a href="#">Economics</a>
                <a href="#">Politics</a>
                <a href="#">Lifestyle</a>
                <a href="#">Technology</a>
                <a href="#">Trades</a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="sidebar">
                <div className="sidebar-widget">
                  <div className="search-widget">
                    <form>
                      <input className="form-control" type="text" placeholder="Search Keyword" />
                      <button className="btn">
                        <i className="fa fa-search"></i>
                      </button>
                    </form>
                  </div>
                </div>
                <div className="sidebar-widget">
                  <h2 className="widget-title">Recent Post</h2>
                  {[1, 2, 3].map((n) => (
                    <div className="recent-post" key={n} style={{ marginBottom: 16 }}>
                      <div className="post-item">
                        <div className="post-img">
                          <img src={`/img/post-${n}.jpg`} alt="" />
                        </div>
                        <div className="post-text">
                          <Link to="/single">Lorem ipsum dolor sit amet consec adipis elit</Link>
                          <div className="post-meta">
                            <p>
                              By<a href="#">Admin</a>
                            </p>
                            <p>
                              In<a href="#">Web Design</a>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
