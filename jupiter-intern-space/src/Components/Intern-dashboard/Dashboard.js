import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import InternNavbar from "../Intern-Navbar/Navbar";
import axios from "axios";

const Dashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchEnrollments = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/internship-enrollments/user/${userId}`,
        );
        setEnrollments(response.data);
      } catch (error) {
        console.error("Error fetching internship enrollments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, [userId]);

  if (!userId) return <p className="text-center mt-5">User not logged in</p>;

  return (
    <>
      <InternNavbar />
      <div
        className="container dashboard-container"
        style={{ marginTop: "80px" }}
      >
        <h2 className="dashboard-title">
          <span className="subtitle">Dashboard</span>
        </h2>
        <br />

        {loading ? (
          <p className="text-center">Loading your internships...</p>
        ) : enrollments.length === 0 ? (
          <p className="text-center">No enrolled internships found.</p>
        ) : (
          enrollments.map((enrollment) => {
            const internship = enrollment.internship;

            return (
              <div className="internship-block" key={enrollment.id}>
                <div className="row g-4 mb-4">
                  {/* 1️⃣ Internship Overview */}
                  <div className="col-md-6 col-lg-4">
                    <div className="card overview-card shadow-sm">
                      <div className="card-header">Overview</div>
                      <div className="card-body">
                        <h5>{internship.title}</h5>
                        <p>
                          <strong>Domain:</strong> {internship.technologyDomain}
                        </p>
                        <p>
                          <strong>Mode:</strong> {internship.mode}
                        </p>
                        <p>
                          <strong>Duration:</strong> {internship.duration}
                        </p>
                        <p>
                          <strong>Start – End:</strong> {internship.startDate} –{" "}
                          {internship.endDate}
                        </p>
                        <span
                          className={`badge ${
                            enrollment.status === "CONFIRMED"
                              ? "bg-success"
                              : enrollment.status === "PENDING"
                                ? "bg-warning text-dark"
                                : "bg-danger"
                          }`}
                        >
                          {enrollment.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 2️⃣ Live Class Details */}
                  <div className="col-md-6 col-lg-4">
                    <div className="card overview-card shadow-sm">
                      <div className="card-header">Live Class</div>
                      <div className="card-body">
                        <p>
                          <strong>Platform:</strong>{" "}
                          {internship.meetingPlatform}
                        </p>
                        <p>
                          <strong>Schedule:</strong> {internship.classSchedule}
                        </p>
                        <p>
                          <strong>Instructor:</strong>{" "}
                          {internship.instructorName}
                        </p>
                        {internship.meetingLink && (
                          <a
                            href={internship.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-primary btn-sm mt-2"
                          >
                            Join Class
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 3️⃣ Instructor & Support */}
                  <div className="col-md-6 col-lg-4">
                    <div className="card overview-card shadow-sm">
                      <div className="card-header">Instructor & Support</div>
                      <div className="card-body">
                        <p>
                          <strong>Instructor:</strong>{" "}
                          {internship.instructorName}
                        </p>
                        <p>
                          <strong>Email:</strong> {internship.instructorEmail}
                        </p>
                        <p>
                          <strong>Coordinator:</strong> {internship.mentorName}
                        </p>
                        <p>
                          <strong>Helpdesk:</strong> {internship.supportContact}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4️⃣ Learning Resources */}
                {internship.resources && internship.resources.length > 0 && (
                  <div className="row g-4 mb-4">
                    <div className="col-md-6 col-lg-4">
                      <div className="card resource-card shadow-sm">
                        <div className="card-header">Learning Resources</div>
                        <div className="card-body">
                          {internship.resources.map((res, idx) => (
                            <div className="resource-block" key={idx}>
                              {res.type === "PDF" && "📄"} {res.title} (
                              {res.type})
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 5️⃣ Tasks & Assignments */}
                    {internship.assignments &&
                      internship.assignments.length > 0 && (
                        <div className="col-md-6 col-lg-4">
                          <div className="card resource-card shadow-sm">
                            <div className="card-header">Assignments</div>
                            <div className="card-body">
                              {internship.assignments.map((task, idx) => (
                                <div
                                  className={`task-block ${
                                    task.status === "Pending"
                                      ? "pending"
                                      : "submitted"
                                  }`}
                                  key={idx}
                                >
                                  <h6>{task.title}</h6>
                                  {task.dueDate && <p>Due: {task.dueDate}</p>}
                                  <span
                                    className={`badge ${
                                      task.status === "Pending"
                                        ? "bg-warning text-dark"
                                        : "bg-success"
                                    }`}
                                  >
                                    {task.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                    {/* 6️⃣ Project Module */}
                    {internship.project && (
                      <div className="col-md-6 col-lg-4">
                        <div className="card resource-card shadow-sm">
                          <div className="card-header">Project</div>
                          <div className="card-body">
                            <h6>{internship.project.title}</h6>
                            <p>{internship.project.description}</p>
                            <p>Milestones: {internship.project.milestones}</p>
                            {internship.project.githubLink && (
                              <a
                                href={internship.project.githubLink}
                                className="btn btn-outline-primary btn-sm mt-1"
                              >
                                Submit GitHub Link
                              </a>
                            )}
                            <span className="badge bg-info mt-2 d-block">
                              {internship.project.status || "Under Review"}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 7️⃣ Attendance */}
                {internship.attendance && internship.attendance.length > 0 && (
                  <div className="row g-4 mb-4">
                    <div className="col-md-6 col-lg-4">
                      <div className="card overview-card shadow-sm">
                        <div className="card-header">Attendance</div>
                        <div className="card-body">
                          {internship.attendance.map((att, idx) => (
                            <div
                              className={`attendance-block ${
                                att.status === "Absent" ? "absent" : ""
                              }`}
                              key={idx}
                            >
                              {att.date} – {att.status}
                            </div>
                          ))}
                          <p className="mt-2">
                            <strong>Total Attendance:</strong>{" "}
                            {internship.totalAttendance}%
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 8️⃣ Announcements */}
                    {internship.announcements &&
                      internship.announcements.length > 0 && (
                        <div className="col-md-6 col-lg-8">
                          <div className="card overview-card shadow-sm">
                            <div className="card-header">Announcements</div>
                            <div className="card-body">
                              {internship.announcements.map((ann, idx) => (
                                <div
                                  className={`notification ${ann.type}`}
                                  key={idx}
                                >
                                  {ann.message}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                  </div>
                )}

                {/* 9️⃣ Payment & Certificate */}
                <div className="row g-4 mb-4">
                  <div className="col-md-6 col-lg-4">
                    <div className="card overview-card shadow-sm">
                      <div className="card-header">Payment & Certificate</div>
                      <div className="card-body">
                        <p>
                          <strong>Payment Status:</strong>{" "}
                          <span
                            className={`badge ${
                              internship.paymentStatus === "Paid"
                                ? "bg-success"
                                : "bg-warning text-dark"
                            }`}
                          >
                            {internship.paymentStatus}
                          </span>
                        </p>
                        <button className="btn btn-outline-primary btn-sm me-2">
                          Download Invoice
                        </button>
                        <button
                          className="btn btn-outline-success btn-sm"
                          disabled={enrollment.status !== "CONFIRMED"}
                        >
                          Download Certificate
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 10️⃣ Profile & Settings */}
                  <div className="col-md-6 col-lg-4">
                    <div className="card overview-card shadow-sm">
                      <div className="card-header">Profile & Settings</div>
                      <div className="card-body">
                        <div className="quick-links">
                          <a href="#">View Profile</a>
                          <a href="#">Change Password</a>
                          <a href="/" className="text-danger">
                            Logout
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <hr />
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Dashboard;
