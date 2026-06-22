import React, { useEffect, useState } from "react";
import Navbar from "../Intern-Navbar/Navbar";
import "./BrowseProjects.css";

const BrowseProjects = () => {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrollingId, setEnrollingId] = useState(null);
  const [enrolledProjects, setEnrolledProjects] = useState([]);

  // ✅ Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // 🔹 Fetch all projects
  useEffect(() => {
    fetch("http://localhost:8080/admedic-projects/all")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch projects");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🔹 Fetch user's enrolled project IDs
  useEffect(() => {
    if (!userId) return;

    fetch(
      `http://localhost:8080/project-enrollments/user/${userId}/project-ids`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch enrolled projects");
        return res.json();
      })
      .then((data) => setEnrolledProjects(data))
      .catch((err) => console.error(err.message));
  }, [userId]);

  // 🔔 Enroll user into project
  const handleEnroll = async (projectId) => {
    if (!userId) {
      alert("Please login to enroll");
      return;
    }

    setEnrollingId(projectId);

    try {
      const response = await fetch(
        `http://localhost:8080/project-enrollments/enroll?userId=${userId}&projectId=${projectId}`,
        { method: "POST" }
      );

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg);
      }

      alert("Project enrollment successful 🎉");

      // ✅ Update UI instantly
      setEnrolledProjects((prev) => [...prev, projectId]);
    } catch (err) {
      alert(err.message || "Enrollment failed");
    } finally {
      setEnrollingId(null);
    }
  };

  // 🔍 Filter projects
  const filteredProjects = projects.filter((project) =>
    project.technologyname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="container browse-projects-container">
        <h2 className="mb-4 fw-bold">Browse Academic Projects</h2>

        {/* Search */}
        <input
          className="form-control mb-4"
          placeholder="Search Projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading && <p className="text-center">Loading projects...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row">
          {!loading && filteredProjects.length > 0
            ? filteredProjects.map((project) => {
                const isEnrolled = enrolledProjects.includes(project.id);

                return (
                  <div className="col-lg-4 col-md-6 mb-4" key={project.id}>
                    <div className="card project-card h-100 shadow-sm">
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title text-primary">
                          {project.technologyname}
                        </h5>

                        <p className="card-text text-muted small">
                          {project.description}
                        </p>

                        <button
                          className="btn btn-outline-success btn-sm mt-auto"
                          disabled={isEnrolled || enrollingId === project.id}
                          onClick={() => handleEnroll(project.id)}
                        >
                          {isEnrolled
                            ? "✓ Enrolled"
                            : enrollingId === project.id
                              ? "Enrolling..."
                              : "Enroll"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            : !loading && <p className="text-center">No projects found.</p>}
        </div>
      </div>
    </>
  );
};

export default BrowseProjects;
