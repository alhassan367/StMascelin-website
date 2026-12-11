import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="school-header">

      {/* School Branding */}
      <div className="school-brand">

        <Link to="/" className="school-brand-link" onClick={closeMenu}>
          <img
            src="/images/school-logo.png"
            alt="Saint Marcellin Champagnat School logo"
            className="school-logo"
          />

          <div className="school-brand-details">
            <h1 className="school-name">
              Saint Marcellin Champagnat School
            </h1>

            <p className="school-motto">
              All Things In Christ.
            </p>
          </div>
        </Link>

      </div>

      {/* Mobile Menu Button */}
      <button
        className={`mobile-menu-button ${menuOpen ? "menu-open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="school-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navigation Menu */}
      <nav
        id="school-navigation"
        className={`school-navigation ${menuOpen ? "navigation-open" : ""}`}
      >

        <ul className="navigation-list">

          <li className="navigation-item">
            <NavLink to="/" end onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Home
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/about" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              About
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/academics" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Academics
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/admissions" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Admissions
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/facilities" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Facilities
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/gallery" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Gallery
            </NavLink>
          </li>

          <li className="navigation-item">
            <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) =>
              isActive ? "navigation-link active-link" : "navigation-link"
            }>
              Contact
            </NavLink>
          </li>

        </ul>

        {/* Admission Button */}
        <div className="navigation-action">
          <Link
            to="/admissions"
            className="admission-button"
            onClick={closeMenu}
          >
            Apply Now
          </Link>
        </div>

      </nav>

    </header>
  );
}

export default Navbar;