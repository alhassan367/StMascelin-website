import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="school-footer">

      <div className="footer-container">

        {/* School Information */}
        <div className="footer-school-info">

          <div className="footer-brand">
            <img
              src="/images/school-logo.png"
              alt="Saint Marcellin Champagnat School logo"
              className="footer-logo"
            />

            <h2 className="footer-school-name">
              Saint Marcellin Champagnat School
            </h2>
          </div>

          <p className="footer-school-description">
            All Things In Christ.

            We are committed to providing quality education
            and helping every child reach their full potential.
          </p>

        </div>

        {/* Quick Links */}
        <div className="footer-links">

          <h3 className="footer-heading">Quick Links</h3>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
            <li><Link to="/facilities">Facilities</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>

        </div>

        {/* Contact Information */}
        <div className="footer-contact">

          <h3 className="footer-heading">Contact Us</h3>

          <p>
            <span className="footer-contact-label">Location:</span>
            Ghana
          </p>

          <p>
            <span className="footer-contact-label">Phone:</span>
            <a href="tel:+233552011910">
              +233 552 011 910
            </a>
          </p>

          <p>
            <span className="footer-contact-label">Email:</span>
            <a href="mailto:marcellinchampagnatbuokrom@gmail.com">
              marcellinchampagnatbuokrom@gmail.com
            </a>
          </p>

          <p className="footer-contact-note">
            We are always happy to hear from you.
          </p>

        </div>

        {/* Social Media */}
        <div className="footer-social">

          <h3 className="footer-heading">Follow Us</h3>

          <p>
            Connect with us on social media.
          </p>

          <div className="footer-social-links">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>YouTube</span>
          </div>

        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">

        <p>
          &copy; {new Date().getFullYear()} Saint Marcellin Champagnat School.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;