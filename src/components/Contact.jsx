
function Contact() {
  return (
    <section id="contact" className="bg-light py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-3">Contact Us</h2>
        <p className="text-muted mb-4">
          Have questions? Get in touch with us.
        </p>

        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:studentportal@example.com">
            studentportal@example.com
          </a>
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          <a href="tel:+919876543210">
            +91 98765 43210
          </a>
        </p>

        <p>
          <strong>Address:</strong> Coimbatore, Tamil Nadu
        </p>
      </div>
    </section>
  )
}

export default Contact
