
import { useState } from 'react'

function Welcome() {
  const students = [
    {
      name: "Aarav Sharma",
      id: "STU2026001",
      department: "Computer Science",
      year: "First Year",
      attendance: "94%",
      grade: "A+",
      initials: "AS",
      color: "profile-blue"
    },
    {
      name: "Mira Patel",
      id: "STU2026002",
      department: "Information Technology",
      year: "Second Year",
      attendance: "97%",
      grade: "A",
      initials: "MP",
      color: "profile-orange"
    },
    {
      name: "Dev Kumar",
      id: "STU2026003",
      department: "Electronics",
      year: "Third Year",
      attendance: "91%",
      grade: "A+",
      initials: "DK",
      color: "profile-purple"
    }
  ]

  const [activeStudent, setActiveStudent] = useState(0)
  const [showMessage, setShowMessage] = useState(false)

  const student = students[activeStudent]

  return (
    <section id="home" className="hero-section interactive-hero">
      <div className="hero-orb orb-one"></div>
      <div className="hero-orb orb-two"></div>

      <div className="container">
        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className="col-lg-6 hero-content">
            <div className="hero-label">
              <span className="label-dot"></span>
              A SMARTER WAY TO MANAGE STUDENT LIFE
            </div>

            <h1>
              Your Campus.
              <br />
              Your Journey.
              <br />
              <span>One Space.</span>
            </h1>

            <p className="hero-description">
              Meet STUDORA — a fresh and simple way to explore
              student records, attendance and academic information.
              Everything begins in one organized place.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="hero-primary-btn">
                Explore STUDORA <span>↗</span>
              </a>

              <button
                className="hero-secondary-btn"
                onClick={() => setShowMessage(!showMessage)}
              >
                {showMessage ? "Close message" : "What's inside?"}
              </button>
            </div>

            {showMessage && (
              <div className="hero-popup">
                <strong>Three things. One experience.</strong>
                <p>Student records, attendance tracking and examination information — organized simply.</p>
              </div>
            )}

            <div className="hero-bottom-note">
              <span>01</span>
              <div></div>
              <span>DESIGNED FOR STUDENT SUCCESS</span>
            </div>
          </div>

          {/* RIGHT SIDE - INTERACTIVE PROFILE */}
          <div className="col-lg-6">
            <div className="interactive-profile-area">

              <div className="profile-floating-tag tag-top">
                <span>✦</span> Student spotlight
              </div>

              <div className="student-profile-card">

                <div className="profile-card-header">
                  <div>
                    <span className="profile-overline">STUDORA / PROFILE</span>
                    <h3>Student Snapshot</h3>
                  </div>
                  <span className="profile-status">
                    <span></span> ACTIVE
                  </span>
                </div>

                <div className="profile-person">
                  <div className={`profile-avatar ${student.color}`}>
                    {student.initials}
                  </div>

                  <div className="profile-person-info">
                    <h2>{student.name}</h2>
                    <p>{student.id}</p>
                    <span>{student.department}</span>
                  </div>
                </div>

                <div className="profile-divider"></div>

                <div className="profile-details">
                  <div>
                    <span>ACADEMIC YEAR</span>
                    <strong>{student.year}</strong>
                  </div>
                  <div>
                    <span>ATTENDANCE</span>
                    <strong className="profile-highlight">{student.attendance}</strong>
                  </div>
                  <div>
                    <span>GRADE</span>
                    <strong>{student.grade}</strong>
                  </div>
                </div>

                <div className="profile-progress-area">
                  <div className="progress-heading">
                    <span>Attendance overview</span>
                    <strong>{student.attendance}</strong>
                  </div>
                  <div className="profile-progress">
                    <div
                      style={{ width: student.attendance }}
                      className="profile-progress-fill"
                    ></div>
                  </div>
                </div>

                <div className="profile-switch-area">
                  <span>TRY ANOTHER PROFILE</span>
                  <div className="profile-switch-buttons">
                    {students.map((item, index) => (
                      <button
                        key={item.id}
                        className={activeStudent === index ? "profile-switch active" : "profile-switch"}
                        onClick={() => setActiveStudent(index)}
                        aria-label={`Show ${item.name} profile`}
                        aria-pressed={activeStudent === index}
                      >
                        {item.initials}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              <div className="profile-floating-tag tag-bottom">
                <span>✓</span> Information, organized.
              </div>

              <div className="profile-decoration decoration-star">✳</div>
              <div className="profile-decoration decoration-circle"></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Welcome
