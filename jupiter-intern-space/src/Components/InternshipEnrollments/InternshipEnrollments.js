import React, { useEffect, useState } from "react";
import Navbar from "../Intern-Navbar/Navbar";
import "./InternshipEnrollments.css";

const InternshipEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:8080/internship-enrollments/user/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch enrolled internships");
        }
        return response.json();
      })
      .then((data) => {
        setEnrollments(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]);

  return (
    <>
      <Navbar />
      <br />
      <br />
      <br />

      <div className="container enrollment-container">
        <h2 className="mb-4 fw-bold">My Enrolled Internships</h2>

        {loading && <p className="text-center">Loading enrollments...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row">
          {!loading && enrollments.length > 0
            ? enrollments.map((enrollment) => (
                <div className="col-lg-4 col-md-6 mb-4" key={enrollment.id}>
                  <div className="card enrollment-card h-100 shadow-sm">
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-primary">
                        {enrollment.internship.title}
                      </h5>

                      <p className="card-text text-muted small">
                        {enrollment.internship.description}
                      </p>

                      <p className="small mb-2">
                        <strong>Domain:</strong> {enrollment.internship.domain}{" "}
                        <br />
                        <strong>Duration:</strong>{" "}
                        {enrollment.internship.duration}
                      </p>

                      <span
                        className={`badge mb-2 ${
                          enrollment.status === "CONFIRMED"
                            ? "bg-success"
                            : enrollment.status === "PENDING"
                              ? "bg-warning text-dark"
                              : "bg-danger"
                        }`}
                      >
                        {enrollment.status}
                      </span>

                      <small className="text-muted mt-auto">
                        Enrolled on:{" "}
                        {new Date(enrollment.enrolledAt).toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                </div>
              ))
            : !loading && (
                <p className="text-center">
                  You have not enrolled in any internships yet.
                </p>
              )}
        </div>
      </div>
    </>
  );
};

export default InternshipEnrollments;
