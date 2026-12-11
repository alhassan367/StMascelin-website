import { Link } from "react-router-dom";
import "../styles/hero.css";

function Hero() {

  return (

    <section className="hero-section">

      <div className="hero-overlay">

        <div className="hero-container">

          {/* Hero Content */}

          <div className="hero-content">

            <span className="hero-subtitle">
              Welcome to Saint Mascellin Champagnat School
            </span>

            <h1 className="hero-title">
              Building Excellence,
              <span className="hero-highlight">
                Inspiring the Future.
              </span>
            </h1>

            <p className="hero-description">
              At Saint Mascellin Champagnat School, we provide quality education
              in a caring and supportive environment where every
              child is encouraged to learn, grow and succeed.
            </p>

            {/* Hero Buttons */}

            <div className="hero-buttons">

              <Link
                to="/about"
                className="hero-explore-button"
              >
                Explore Our School
              </Link>

              <Link
                to="/admissions"
                className="hero-admission-button"
              >
                Apply Now
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Hero;