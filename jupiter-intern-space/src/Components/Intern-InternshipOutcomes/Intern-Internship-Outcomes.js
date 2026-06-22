import React, { useEffect, useState } from "react";
import Navbar from "../Intern-Navbar/Navbar";
import "./Intern-Internship-Outcomes.css";

const InternshipOutcomes = () => {
  const [outcomes, setOutcomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    // 1️⃣ Get user enrollments
    fetch(`http://localhost:8080/internship-enrollments/user/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch enrollments");
        return res.json();
      })
      .then(async (enrollments) => {
        // 2️⃣ Extract internship titles
        const titles = enrollments.map(
          (enrollment) => enrollment.internship.title
        );

        // 3️⃣ Fetch outcomes for each title
        const outcomeRequests = titles.map((title) =>
          fetch(
            `http://localhost:8080/api/internship-outcomes/internship/${encodeURIComponent(
              title
            )}`
          ).then((res) => (res.ok ? res.json() : []))
        );

        const outcomesData = await Promise.all(outcomeRequests);

        // Flatten array of arrays
        const mergedOutcomes = outcomesData.flat();
        setOutcomes(mergedOutcomes);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [userId]);

  const handleDownload = (title) => {
    window.open(
      `http://localhost:8080/api/internship-outcomes/download/${encodeURIComponent(
        title
      )}`,
      "_blank"
    );
  };

  return (
    <>
      <Navbar />
      <br />
      <br />
      <br />

      <div className="container outcomes-container">
        <h2 className="mb-4 fw-bold">My Internship Documents</h2>

        {loading && <p className="text-center">Loading documents...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row">
          {!loading && outcomes.length > 0 ? (
            outcomes.map((outcome) => (
              <div className="col-lg-4 col-md-6 mb-4" key={outcome.id}>
                <div className="card outcome-card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-primary">
                      {outcome.internshipTitle}
                    </h5>

                    <p className="card-text text-muted small">
                      Document Type: <strong>{outcome.documentType}</strong>
                    </p>

                    <button
                      className="btn btn-outline-primary btn-sm mt-auto"
                      onClick={() => handleDownload(outcome.internshipTitle)}
                    >
                      Download Document
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            !loading && (
              <p className="text-center">
                No internship documents available yet.
              </p>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default InternshipOutcomes;
