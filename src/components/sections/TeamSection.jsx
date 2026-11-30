import { teamMembers } from '../../data/site.js'

export default function TeamSection() {
  return (
    <div className="team">
      <div className="container">
        <div className="section-header text-center">
          <p>Meet Our Team</p>
          <h2>Our Engineers & Workers</h2>
        </div>
        <div className="row">
          {teamMembers.map((member) => (
            <div className="col-lg-3 col-md-6" key={member.name}>
              <div className="team-item">
                <div className="team-img">
                  <img src={member.img} alt={member.name} />
                </div>
                <div className="team-text">
                  <h2>{member.name}</h2>
                  <p>{member.role}</p>
                  <div className="team-social">
                    <a href="#">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
