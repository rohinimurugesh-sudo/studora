
import { useState } from 'react'

function Services() {
  const [activeCard, setActiveCard] = useState(null)

  const services = [
    {
      number: "01",
      icon: "✦",
      title: "Student Records",
      description: "Keep student profiles and academic information organized in one place.",
      details: "Manage student names, registration numbers, department details and personal profiles with an organized record system.",
      color: "service-blue",
      label: "INFORMATION"
    },
    {
      number: "02",
      icon: "◷",
      title: "Attendance",
      description: "Make attendance tracking simple and keep records easy to review.",
      details: "Track daily attendance, monitor student participation and review attendance records whenever required.",
      color: "service-orange",
      label: "TRACKING"
    },
    {
      number: "03",
      icon: "✧",
      title: "Examination",
      description: "Organize examination schedules, marks and academic performance.",
      details: "Keep examination schedules, subject marks and student academic performance information organized.",
      color: "service-cream",
      label: "ACADEMICS"
    }
  ]

  return (
    <section id="services" className="services-section">
      <div className="container">

        <div className="services-heading">
          <div>
            <span className="section-label">WHAT WE OFFER — 01/03</span>
            <h2>
              Everything organized.
              <br />
              <span>Nothing complicated.</span>
            </h2>
          </div>

          <p>
            Simple tools to make student information
            easier to organize, manage and understand.
          </p>
        </div>

        <div className="row g-4 mt-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-4" key={service.number}>
              <div
                className={`creative-service-card ${service.color} ${
                  activeCard === index ? 'service-expanded' : ''
                }`}
              >
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <span className="service-label">{service.label}</span>
                </div>

                <div className="service-symbol">{service.icon}</div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                {activeCard === index && (
                  <div className="service-details">
                    {service.details}
                  </div>
                )}

                <button
                  className="service-link"
                  onClick={() =>
                    setActiveCard(
                      activeCard === index ? null : index
                    )
                  }
                  aria-expanded={activeCard === index}
                >
                  {activeCard === index ? 'Show less' : 'Discover more'}
                  <span>{activeCard === index ? '−' : '↗'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="services-bottom-note">
          <span>✦</span> THREE ESSENTIAL SERVICES. ONE SIMPLE EXPERIENCE.
        </div>

      </div>
    </section>
  )
}

export default Services
