import { useState } from "react";
import "../styles/contact.css";

function Contact() {
  const [formMessage, setFormMessage] = useState("");

  const contactDetails = [
    {
      icon: "📍",
      title: "Our Location",
      information: "Ghana",
    },
    {
      icon: "📞",
      title: "Phone Number",
      information: "+233 552 011 910",
    },
    {
      icon: "✉️",
      title: "Email Address",
      information: "marcellinchampagnatbuokrom@gmail.com",
    },
    {
      icon: "🕒",
      title: "Office Hours",
      information: "Monday – Friday, 8:00 AM – 4:00 PM",
    },
  ];

  // HANDLE FORM SUBMISSION
  const handleSubmit = (event) => {
    event.preventDefault();

    setFormMessage(
      "Your form has been validated successfully. Email delivery will be available once the contact form is connected to an email service."
    );

    event.target.reset();
  };

  return (
    <div className="contact-page">

      {/* CONTACT HERO SECTION */}
      <section className="contact-hero-section">
        <div className="contact-hero-container">

          <span className="contact-hero-subtitle">
            Get in Touch With Us
          </span>

          <h1 className="contact-hero-title">
            Contact Saint Marcellin Champagnat School
          </h1>

          <p className="contact-hero-description">
            We would love to hear from you. Contact us for admissions,
            enquiries, school information or any assistance you need.
          </p>

        </div>
      </section>

      {/* CONTACT INFORMATION SECTION */}
      <section className="contact-information-section">
        <div className="contact-container">

          <div className="contact-section-heading">

            <span className="contact-section-subtitle">
              Contact Information
            </span>

            <h2 className="contact-section-title">
              We Are Here to Help You
            </h2>

            <p className="contact-section-description">
              Reach out to us through any of the contact details below.
              Our school administration will be happy to assist you.
            </p>

          </div>

          <div className="contact-details-grid">

            {contactDetails.map((detail, index) => (
              <article className="contact-detail-card" key={index}>

                <div className="contact-detail-icon">
                  {detail.icon}
                </div>

                <h3 className="contact-detail-title">
                  {detail.title}
                </h3>

                <p className="contact-detail-information">
                  {detail.information}
                </p>

              </article>
            ))}

          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="contact-form-section">
        <div className="contact-container">

          <div className="contact-form-layout">

            <div className="contact-form-introduction">

              <span className="contact-section-subtitle">
                Send Us a Message
              </span>

              <h2 className="contact-form-heading">
                Have a Question?
              </h2>

              <p className="contact-form-description">
                Whether you are a parent, guardian or prospective
                student, please send us your message. We will be
                happy to hear from you.
              </p>

              <a
                href="https://wa.me/233552011910"
                className="contact-whatsapp-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat With Us on WhatsApp
              </a>

            </div>

            {/* CONTACT FORM */}
            <form
              className="school-contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-group">

                <label htmlFor="contact-name">
                  Full Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  minLength="3"
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="contact-phone">
                  Phone Number
                </label>

                <input
                  type="tel"
                  id="contact-phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="contact-subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  required
                  minLength="3"
                />

              </div>

              <div className="contact-form-group">

                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                  minLength="10"
                ></textarea>

              </div>

              <button
                type="submit"
                className="contact-submit-button"
              >
                Send Message
              </button>

              {/* FORM FEEDBACK */}
              {formMessage && (
                <p
                  className="contact-form-feedback"
                  role="status"
                  aria-live="polite"
                >
                  {formMessage}
                </p>
              )}

            </form>

          </div>
        </div>
      </section>

      {/* GOOGLE MAPS SECTION */}
      <section className="contact-map-section">
        <div className="contact-container">

          <div className="contact-section-heading">

            <span className="contact-section-subtitle">
              Find Our School
            </span>

            <h2 className="contact-section-title">
              Our School Location
            </h2>

            <p className="contact-section-description">
              Visit us at Saint Marcellin Champagnat School. We look forward
              to welcoming you.
            </p>

          </div>

          <div className="contact-map-placeholder">
            <p>
              Add your school's Google Maps location here.
            </p>
          </div>

        </div>
      </section>

      {/* SOCIAL MEDIA SECTION */}
      <section className="contact-social-section">
        <div className="contact-container">

          <h2 className="contact-social-title">
            Connect With Saint Marcellin Champagnat School
          </h2>

          <p className="contact-social-description">
            Follow our school for updates, announcements,
            activities and memorable moments.
          </p>

          <div className="contact-social-links">

            <a href="#" aria-label="Facebook">
              Facebook
            </a>

            <a href="#" aria-label="Instagram">
              Instagram
            </a>

            <a href="#" aria-label="YouTube">
              YouTube
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Contact;