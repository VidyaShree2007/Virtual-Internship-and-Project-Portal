import React, { useState, useEffect } from "react";
import "./login.css";
import { useNavigate, Link } from "react-router-dom";
import ForgotPassword from "../forgot-password/forgot-password";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { FaEnvelope, FaLock } from "react-icons/fa";

/* ── Stick-figure SVG avatar (same style as reference images) ───────── */
const StickAvatar = ({ phase }) => (
  <svg
    viewBox="0 0 100 200"
    xmlns="http://www.w3.org/2000/svg"
    className={`avatar-svg phase-${phase}`}
  >//update
    {/* Head */}
    <circle cx="50" cy="28" r="16" fill="#FFDBB5" stroke="#c8956c" strokeWidth="1.5" />
    {/* Hair */}
    <ellipse cx="50" cy="15" rx="16" ry="8" fill="#2c1810" />
    {/* Eyes */}
    <circle cx="44" cy="26" r="2.5" fill="#2c3e50" />
    <circle cx="56" cy="26" r="2.5" fill="#2c3e50" />
    {/* Smile */}
    <path d="M44 33 Q50 38 56 33" stroke="#c8956c" strokeWidth="1.2" fill="none" strokeLinecap="round" />

    {/* Neck */}
    <line x1="50" y1="44" x2="50" y2="52" stroke="#FFDBB5" strokeWidth="4" strokeLinecap="round" />

    {/* Body (torso) */}
    <line x1="50" y1="52" x2="50" y2="105" stroke="#2c3e50" strokeWidth="6" strokeLinecap="round" />

    {/* Shirt detail */}
    <rect x="35" y="55" width="30" height="38" rx="5" fill="#3498db" opacity="0.85" />
    <line x1="50" y1="55" x2="50" y2="93" stroke="#2980b9" strokeWidth="1.5" />

    {/* Left Arm */}
    <g className="arm-l">
      <line x1="35" y1="62" x2="16" y2="82" stroke="#FFDBB5" strokeWidth="5" strokeLinecap="round" />
      <circle cx="16" cy="82" r="5" fill="#FFDBB5" stroke="#c8956c" strokeWidth="1" />
    </g>

    {/* Right Arm (holding rope) */}
    <g className="arm-r">
      <line x1="65" y1="62" x2="88" y2="78" stroke="#FFDBB5" strokeWidth="5" strokeLinecap="round" />
      <circle cx="88" cy="78" r="5" fill="#FFDBB5" stroke="#c8956c" strokeWidth="1" />
    </g>

    {/* Rope from right hand - visible when card should be pulled */}
    <line
      x1="93" y1="78"
      x2="200" y2="78"
      stroke="#e0a87c"
      strokeWidth="2.5"
      strokeDasharray="5 4"
      className="rope"
      opacity={phase === "arrived" || phase === "idle" ? 0 : 0}
    />

    {/* Belt */}
    <rect x="35" y="93" width="30" height="5" rx="2" fill="#1a252f" />

    {/* Left Leg (moonwalk) */}
    <g className="leg-l">
      <line x1="44" y1="105" x2="38" y2="145" stroke="#1a252f" strokeWidth="6" strokeLinecap="round" />
      {/* Shoe */}
      <ellipse cx="34" cy="152" rx="10" ry="5" fill="#1a1a1a" />
      <line x1="38" y1="145" x2="34" y2="152" stroke="#1a252f" strokeWidth="6" strokeLinecap="round" />
    </g>

    {/* Right Leg (moonwalk) */}
    <g className="leg-r">
      <line x1="56" y1="105" x2="62" y2="145" stroke="#1a252f" strokeWidth="6" strokeLinecap="round" />
      {/* Shoe */}
      <ellipse cx="66" cy="152" rx="10" ry="5" fill="#1a1a1a" />
      <line x1="62" y1="145" x2="66" y2="152" stroke="#1a252f" strokeWidth="6" strokeLinecap="round" />
    </g>

    {/* Shadow under feet */}
    <ellipse cx="50" cy="165" rx="22" ry="5" fill="rgba(0,0,0,0.15)" />
  </svg>
);

const Login = () => {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  // phase: "walking" → "arrived" → "idle"
  const [phase, setPhase] = useState("walking");
  const [isFlipping, setIsFlipping] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    // After moonwalk animation completes (~3.5s), show the form
    const t1 = setTimeout(() => setPhase("arrived"), 3500);
    const t2 = setTimeout(() => setPhase("idle"), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `http://localhost:8080/users/email/${loginData.email}`
      );

      if (!response.ok) {
        setMessage("User not found.");
      } else {
        const user = await response.json();
        const decodedPassword = atob(user.password);

        if (decodedPassword === loginData.password) {
          setMessage("Login successful!");
          const { password, ...userWithoutPassword } = user;
          localStorage.setItem("user", JSON.stringify(userWithoutPassword));

          if (loginData.email === "admin@example.com") {
            navigate("/dashboard");
          } else {
            navigate("/intern-dashboard");
          }
        } else {
          setMessage("Incorrect password.");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Login error.");
    }

    setLoading(false);
  };

  const handleSignupClick = () => {
    setIsFlipping(true);
    setTimeout(() => {
      navigate("/signup");
    }, 600); // Match animation duration
  };

  return (
    <div className="login-page">
      {/* Floating orbs / background blobs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Grid overlay for "tech workspace" feel */}
      <div className="grid-overlay" />

      {/* Floating particles */}
      {[...Array(14)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${5 + i * 7}%`,
            animationDelay: `${i * 0.4}s`,
            animationDuration: `${4 + (i % 3)}s`,
          }}
        />
      ))}

      {/* ── Scene ─────────────────────────────────────── */}
      <div className={`login-scene phase-${phase}`}>

        {/* Avatar walking track */}
        <div className="avatar-track">
          <div className={`avatar-mover phase-${phase}`}>
            <StickAvatar phase={phase} />
          </div>
        </div>

        {/* Login card slides in once arrived */}
        <div className={`login-card ${phase === "arrived" || phase === "idle" ? "visible" : ""} ${isFlipping ? "flipping" : ""}`}>
          <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
            <img src="/logo.png" alt="Logo" style={{ height: "36px" }} />
            <h4 className="mb-0 fw-bold card-title">Jupiter Intern Space</h4>
          </div>

          <h5 className="text-center mb-4 card-subtitle">Welcome back! 👋</h5>

          {message && (
            <Alert
              variant={message.toLowerCase().includes("success") ? "success" : "danger"}
              className="mb-3 py-2 text-center"
            >
              {message}
            </Alert>
          )}

          <Form onSubmit={handleFormSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="field-label">Email Address</Form.Label>
              <div className="input-group">
                <span className="input-group-text dark-icon">
                  <FaEnvelope />
                </span>
                <Form.Control
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="dark-input border-start-0"
                  required
                />
              </div>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="field-label">Password</Form.Label>
              <div className="input-group">
                <span className="input-group-text dark-icon">
                  <FaLock />
                </span>
                <Form.Control
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="dark-input border-start-0"
                  required
                />
              </div>
            </Form.Group>

            <div className="d-flex justify-content-between align-items-center mb-4">
              <Form.Check type="checkbox" label="Remember me" className="text-light-muted" />
              <button
                type="button"
                className="btn btn-link text-decoration-none p-0 forgot-btn"
                data-bs-toggle="modal"
                data-bs-target="#forgotPasswordModal"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-100 login-btn mb-3" disabled={loading}>
              {loading ? <Spinner animation="border" size="sm" /> : "Log In"}
            </Button>

            <div className="text-center mt-3" style={{ whiteSpace: 'nowrap' }}>
              <span className="text-light-muted">Don't have an account? </span>
              <button
                type="button"
                onClick={handleSignupClick}
                className="btn btn-link signup-link-dark fw-bold p-0 text-decoration-none"
                style={{ verticalAlign: 'baseline' }}
              >
                Sign up
              </button>
            </div>
          </Form>
        </div>

      </div>

      <ForgotPassword />
    </div>
  );
};

export default Login;
