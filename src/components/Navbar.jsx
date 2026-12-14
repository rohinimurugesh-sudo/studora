
function Navbar() {
  return (
    <nav className="studora-navbar">
      <div className="container">
        <div className="nav-inner">

          <a href="#home" className="studora-logo">
            STUDORA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-cta">
            Let's Connect <span>↗</span>
          </a>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
