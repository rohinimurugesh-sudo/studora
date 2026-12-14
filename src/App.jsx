
import { useState } from 'react'

function App() {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <div className="website">

      <nav className="navbar">
        <h2>STUDORA<span>.</span></h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-text">
          <p className="tag">WELCOME TO STUDORA</p>
          <h1>Make Student Life <span>Simple.</span></h1>
          <p>
            A smarter way to organize student records,
            attendance and academic information.
          </p>

          <a href="#services" className="main-btn">Explore More ↗</a>

          <button
            className="second-btn"
            onClick={() => setShowMessage(!showMessage)}
          >
            {showMessage ? 'Close' : 'Click Me'}
          </button>

          {showMessage && (
            <p className="message">
              Welcome to STUDORA! Your journey to organized learning starts here.
            </p>
          )}
        </div>

        <div className="hero-art">
          <div className="circle">🎓</div>
          <div className="floating-card">✦ Learn. Grow. Achieve.</div>
        </div>
      </section>

      <section className="about" id="about">
        <p className="tag">ABOUT US</p>
        <h2>Everything in One Place.</h2>
        <p>
          STUDORA is designed to make student information
          easy to access, organize and manage.
        </p>
      </section>

      <section className="services" id="services">
        <p className="tag">OUR FEATURES</p>
        <h2>What We Offer</h2>

        <div className="cards">
          <div className="card">
            <div>👩‍🎓</div>
            <h3>Student Records</h3>
            <p>Organize student profiles and academic details.</p>
          </div>

          <div className="card">
            <div>📅</div>
            <h3>Attendance</h3>
            <p>Track and review student attendance easily.</p>
          </div>

          <div className="card">
            <div>📚</div>
            <h3>Examinations</h3>
            <p>Keep marks and examination information organized.</p>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="tag">GET IN TOUCH</p>
        <h2>Let's Connect!</h2>
        <p>Have questions? We'd love to hear from you.</p>
        <a href="mailto:studora@example.com">Contact Us ↗</a>
      </section>

      <footer>
        © 2026 STUDORA. All Rights Reserved.
      </footer>

    </div>
  )
}

export default App
