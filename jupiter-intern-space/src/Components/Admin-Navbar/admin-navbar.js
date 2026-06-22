import React, { useEffect, useState } from "react";
import "./admin-navbar.css";
import {
  Home,
  BookOpen,
  Users,
  Monitor,
  FileText,
  Video,
  Award,
  LogOut,
  Menu,
  X,
  Briefcase,
  CreditCard,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Initialize Bootstrap tooltips safely (collapsed state only)
  useEffect(() => {
    if (isOpen) return;

    const elements = document.querySelectorAll('[data-bs-toggle="tooltip"]');

    elements.forEach((el) => {
      window.bootstrap.Tooltip.getOrCreateInstance(el, {
        trigger: "hover",
      });
    });

    return () => {
      elements.forEach((el) => {
        const instance = window.bootstrap.Tooltip.getInstance(el);
        if (instance) instance.dispose();
      });
    };
  }, [isOpen]);

  return (
    <>
      {/* Toggle Button */}
      <div className="navbar-toggle">
        <button onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`navbar ${isOpen ? "expanded" : "collapsed"}`}>
        <div className="navbar-links">
          <NavItem
            to="/dashboard"
            icon={<Home size={20} />}
            label="Dashboard"
            isOpen={isOpen}
          />

          <NavItem
            to="/college-management"
            icon={<BookOpen size={20} />}
            label="College Management"
            isOpen={isOpen}
          />

          <NavItem
            to="/intern-management"
            icon={<Users size={20} />}
            label="Intern Management"
            isOpen={isOpen}
          />

          <NavItem
            to="/internship-technologies"
            icon={<Monitor size={20} />}
            label="Internship Technologies"
            isOpen={isOpen}
          />

          {/* Internship Programs */}
          <NavItem
            to="/internship-programs"
            icon={<Briefcase size={20} />}
            label="Internship Programs"
            isOpen={isOpen}
          />

          {/* Internship Outcomes */}
          <NavItem
            to="/internship-outcomes"
            icon={<FileText size={20} />}
            label="Internship Outcomes"
            isOpen={isOpen}
          />

          <NavItem
            to="/academic-projects"
            icon={<FileText size={20} />}
            label="Academic Projects"
            isOpen={isOpen}
          />

          <NavItem
            to="/academic-workshops"
            icon={<Video size={20} />}
            label="Academic Workshops"
            isOpen={isOpen}
          />

          <NavItem
            to="/payment-management"
            icon={<CreditCard size={20} />}
            label="Payment Management"
            isOpen={isOpen}
          />


          <NavItem
            to="/certificate-management"
            icon={<Award size={20} />}
            label="Certificate Management"
            isOpen={isOpen}
          />

          {/* Logout */}
          <div
            className="nav-item logout-item"
            onClick={(e) => {
              e.currentTarget.blur();
              const tooltip = window.bootstrap.Tooltip.getInstance(
                e.currentTarget,
              );
              if (tooltip) tooltip.dispose();
              handleLogout();
            }}
            data-bs-toggle={!isOpen ? "tooltip" : undefined}
            data-bs-placement="right"
            title={!isOpen ? "Logout" : ""}
          >
            <LogOut size={20} />
            {isOpen && <span>Logout</span>}
          </div>
        </div>
      </div>
    </>
  );
};

const NavItem = ({ to, icon, label, isOpen }) => {
  const handleClick = (e) => {
    e.currentTarget.blur();
    const tooltip = window.bootstrap.Tooltip.getInstance(e.currentTarget);
    if (tooltip) tooltip.dispose();
  };

  return (
    <Link
      to={to}
      className="nav-item"
      onClick={handleClick}
      data-bs-toggle={!isOpen ? "tooltip" : undefined}
      data-bs-placement="right"
      title={!isOpen ? label : ""}
    >
      {icon}
      {isOpen && <span>{label}</span>}
    </Link>
  );
};

export default Navbar;
