import { Link } from "react-router-dom";
import "../styles/welcome.css";

function Welcome() {

  return (

    <section className="welcome-section">

      <div className="welcome-container">

        {/* Welcome Image */}

        <div className="welcome-image-container">

          <img
            src="/images/school-welcome.jpg"
            alt="Students learning at Saint Keepers School"
            className="welcome-image"
          />

          <div className="welcome-experience-card">

            <h3 className="experience-number">
              Excellence
            </h3>

            <p className="experience-description">
              Through Quality Education
            </p>

          </div>

        </div>


        {/* Welcome Content */}

        <div className="welcome-content">

          <span className="welcome-subtitle">
            GET TO KNOW US
          </span>

          <h2 className="welcome-title">
            Welcome to
            <span className="welcome-school-name">
              Saint Marcellin Champagnat School
            </span>
          </h2>

          <p className="welcome-description">

            Welcome to Saint Marcellin Champagnat School, a place where
            learning, discipline and excellence come together.

            We are committed to providing a supportive learning
            environment that encourages every child to discover
            their abilities and achieve their full potential.

          </p>

          <p className="welcome-secondary-description">

            Our dedicated teachers work together with parents
            to nurture responsible, confident and knowledgeable
            learners who are prepared for the future.

          </p>

          <Link
            to="/about"
            className="welcome-read-more-button"
          >
            Read More About Us
          </Link>

        </div>

      </div>

    </section>

  );

}

export default Welcome;