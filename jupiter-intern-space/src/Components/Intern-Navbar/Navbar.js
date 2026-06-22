import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar fixed-top custom-navbar">
      <div className="container-fluid d-flex align-items-center">
        {/* Toggle button */}
        <button
          className="navbar-toggler me-2"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#offcanvasNavbar"
          aria-controls="offcanvasNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Brand */}
        <a
          className="navbar-brand d-flex align-items-center m-0"
          href="/intern-dashboard"
        >
          <img
            src="/logo.png"
            alt="Intern Space Logo"
            width="32"
            height="32"
            className="me-2"
          />
          <span>Intern Space</span>
        </a>

        {/* Offcanvas */}
        <div
          className="offcanvas offcanvas-end"
          tabIndex="-1"
          id="offcanvasNavbar"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Menu</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
            ></button>
          </div>

          <div className="offcanvas-body">
            <ul className="navbar-nav flex-grow-1 pe-3">
              {/* Browse Internships */}
              <li className="nav-item">
                <a className="nav-link" href="/browse-internships">
                  <i className="bi bi-briefcase me-2"></i>
                  Browse Internships
                </a>
              </li>

              {/* My Internship Enrollments */}
              <li className="nav-item">
                <a className="nav-link" href="/my-internships">
                  <i className="bi bi-pencil-square me-2"></i>
                  Internship Enrollments
                </a>
              </li>

              {/* ✅ My Internship Documents */}
              <li className="nav-item">
                <a className="nav-link" href="/intern-Outcomes">
                  <i className="bi bi-file-earmark-arrow-down me-2"></i>
                  Internship Outcomes
                </a>
              </li>

              {/* Placeholder Features */}
              <li className="nav-item">
                <a className="nav-link" href="/browse-projects">
                  <i className="bi bi-kanban me-2"></i>
                  Browse Projects
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="/my-projects">
                  <i className="bi bi-clipboard-check me-2"></i>
                  Project Enrollments
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Project Reports & Documents
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">
                  <i className="bi bi-person-circle me-2"></i>
                  My Profile
                </a>
              </li>

              {/* Divider */}
              <li>
                <hr className="dropdown-divider" />
              </li>

              {/* Logout */}
              <li className="nav-item">
                <a className="nav-link text-danger" href="/">
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
