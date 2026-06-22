import React, { useEffect, useState } from "react";
import Navbar from "../Intern-Navbar/Navbar";
import "./BrowseInternships.css";

const BrowseInternships = () => {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrollingId, setEnrollingId] = useState(null);
  const [enrolledInternships, setEnrolledInternships] = useState([]);

  // ✅ Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // 🔹 Fetch all internships
  useEffect(() => {
    fetch("http://localhost:8080/internships/all")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch internships");
        return res.json();
      })
      .then((data) => {
        setInternships(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🔹 Fetch user's enrolled internship IDs
  useEffect(() => {
    if (!userId) return;

    fetch(
      `http://localhost:8080/internship-enrollments/user/${userId}/internship-ids`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch enrolled internships");
        return res.json();
      })
      .then((data) => setEnrolledInternships(data))
      .catch((err) => console.error(err.message));
  }, [userId]);

  // 🔔 Enroll user into internship
  const handleEnroll = async (internshipId) => {
    if (!userId) {
      alert("Please login to enroll");
      return;
    }

    setEnrollingId(internshipId);

    try {
      const response = await fetch(
        `http://localhost:8080/internship-enrollments/enroll?userId=${userId}&internshipId=${internshipId}`,
        { method: "POST" },
      );

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg);
      }

      alert("Enrollment successful 🎉");

      // ✅ Update UI instantly
      setEnrolledInternships((prev) => [...prev, internshipId]);
    } catch (err) {
      alert(err.message || "Enrollment failed");
    } finally {
      setEnrollingId(null);
    }
  };

  // 🔍 Filter internships
  const filteredInternships = internships.filter((internship) =>
    internship.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Navbar />

      <div className="container browse-tech-container">
        <h2 className="mb-4 fw-bold">Browse Internships</h2>

        {/* Search */}
        <input
          className="form-control mb-4"
          placeholder="Search Internships..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading && <p className="text-center">Loading internships...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row">
          {!loading && filteredInternships.length > 0
            ? filteredInternships.map((internship) => {
                const isEnrolled = enrolledInternships.includes(internship.id);

                return (
                  <div className="col-lg-4 col-md-6 mb-4" key={internship.id}>
                    <div className="card tech-card h-100 shadow-sm">
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title text-primary">
                          {internship.title}
                        </h5>

                        <p className="card-text text-muted small">
                          {internship.description}
                        </p>

                        <p className="small mb-2">
                          <strong>Domain:</strong> {internship.domain} <br />
                          <strong>Duration:</strong> {internship.duration}
                        </p>

                        <button
                          className="btn btn-outline-primary btn-sm mt-auto"
                          disabled={isEnrolled || enrollingId === internship.id}
                          onClick={() => handleEnroll(internship.id)}
                        >
                          {isEnrolled
                            ? "Enrolled"
                            : enrollingId === internship.id
                              ? "Enrolling..."
                              : "Enroll"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            : !loading && <p className="text-center">No internships found.</p>}
        </div>
      </div>
    </>
  );
};

export default BrowseInternships;
