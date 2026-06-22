import React, { useState, useEffect } from "react";
import Navbar from "../Admin-Navbar/admin-navbar";
import axios from "axios";
import "./internship-programs.css";

const API_BASE_URL = "http://localhost:8080/internships";
const TECHNOLOGY_API_URL = "http://localhost:8080/internship-technologies";

const InternshipPrograms = () => {
  const [internships, setInternships] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    mode: "",
    domain: "",
    duration: "",
    startDate: "",
    endDate: "",
    instructorName: "",
    meetingPlatform: "",
    meetingLink: "",
    meetingDays: "",
    meetingTime: "",
    description: "",
    tools: "",
    fee: "",
    certificateProvided: "",
    status: "",
  });

  // ✅ Fetch internships and technologies on component mount
  useEffect(() => {
    fetchInternships();
    fetchTechnologies();
  }, []);

  // Fetch internship list
  const fetchInternships = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/all`);
      setInternships(res.data);
    } catch (error) {
      console.error("Failed to fetch internships", error);
    }
  };

  // Fetch technology/domain list
  const fetchTechnologies = async () => {
    try {
      const res = await axios.get(`${TECHNOLOGY_API_URL}/all`);
      setTechnologies(res.data);
    } catch (error) {
      console.error("Failed to fetch technologies", error);
    }
  };

  const calculateEndDate = (startDate, duration) => {
    if (!startDate || !duration) return "";

    const weeksMap = {
      "4 Weeks": 4,
      "6 Weeks": 6,
      "8 Weeks": 8,
      "12 Weeks": 12,
    };

    const weeks = weeksMap[duration];
    if (!weeks) return "";

    const start = new Date(startDate);
    start.setDate(start.getDate() + weeks * 7);

    return start.toISOString().slice(0, 16);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;

    let updatedFormData = { ...formData, [id]: value };

    // 🔹 Auto calculate end date
    if (id === "duration" || id === "startDate") {
      const endDate = calculateEndDate(
        id === "startDate" ? value : formData.startDate,
        id === "duration" ? value : formData.duration,
      );

      if (endDate) {
        updatedFormData.endDate = endDate;
      }
    }

    setFormData(updatedFormData);
  };

  // Open modal to add internship
  const handleAddInternship = () => {
    resetForm();
    new window.bootstrap.Modal(
      document.getElementById("internshipModal"),
    ).show();
  };

  // Open modal to edit internship
  const handleUpdateInternship = (internship) => {
    setFormData(internship);
    setIsEditing(true);
    setEditingId(internship.id);
    new window.bootstrap.Modal(
      document.getElementById("internshipModal"),
    ).show();
  };

  // Delete internship
  const handleDeleteInternship = async (id) => {
    if (window.confirm("Are you sure you want to delete this internship?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        fetchInternships();
      } catch (error) {
        console.error("Failed to delete internship", error);
      }
    }
  };

  const validateForm = () => {
    if (!formData.title.trim()) return "Title is required";
    if (!formData.mode) return "Mode is required";
    if (!formData.domain) return "Domain is required";
    if (!formData.startDate) return "Start Date is required";
    if (!formData.duration) return "Duration is required";
    if (!formData.endDate) return "End Date not calculated";

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      return "End Date must be after Start Date";
    }

    if (formData.fee && Number(formData.fee) < 0) {
      return "Fee cannot be negative";
    }

    return null;
  };

  // Submit form (add or edit)
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`${API_BASE_URL}/${editingId}`, {
          id: editingId,
          ...formData,
        });
      } else {
        await axios.post(`${API_BASE_URL}/add`, formData);
      }

      fetchInternships();
      window.bootstrap.Modal.getInstance(
        document.getElementById("internshipModal"),
      ).hide();
      resetForm();
    } catch (error) {
      console.error("Failed to save internship", error);
    }
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      mode: "",
      domain: "",
      duration: "",
      startDate: "",
      endDate: "",
      instructorName: "",
      meetingPlatform: "",
      meetingLink: "",
      meetingDays: "",
      meetingTime: "",
      description: "",
      tools: "",
      fee: "",
      certificateProvided: "",
      status: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  // Filter internships by search
  const filteredInternships = internships.filter((i) =>
    i.title?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="intern-management-layout">
      <div className="sidebar">
        <Navbar />
      </div>

      <div className="main-content p-4">
        {/* Header */}
        <div className="page-header mb-3">
          <h1>Internship Programs</h1>

          <div className="header-actions">
            <input
              type="text"
              className="form-control form-control-sm search-input"
              placeholder="Search internship..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="btn btn-sm btn-primary add-btn"
              onClick={handleAddInternship}
            >
              + Add Internship
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Sl.no</th>
                <th>Title</th>
                <th>Mode</th>
                <th>Domain</th>
                <th>Duration</th>
                <th>Instructor</th>
                <th>Status</th>
                <th style={{ width: "150px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInternships.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.title}</td>
                  <td>{item.mode}</td>
                  <td>{item.domain}</td>
                  <td>{item.duration}</td>
                  <td>{item.instructorName}</td>
                  <td>
                    <span className={`status-badge ${item.status}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => handleUpdateInternship(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteInternship(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        <div className="modal fade" id="internshipModal" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleFormSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {isEditing ? "Update Internship" : "Add Internship"}
                  </h5>
                  <button
                    className="btn-close"
                    data-bs-dismiss="modal"
                  ></button>
                </div>
                <div className="modal-body">
                  <input
                    className="form-control mb-2"
                    id="title"
                    placeholder="Internship Title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                  <select
                    className="form-select mb-2"
                    id="mode"
                    value={formData.mode}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Mode</option>
                    <option value="Online">Online</option>
                    <option value="Offline">Offline</option>
                  </select>
                  <select
                    className="form-select mb-2"
                    id="domain"
                    value={formData.domain}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Technology / Domain</option>
                    {technologies.map((tech) => (
                      <option key={tech.id} value={tech.technologyname}>
                        {tech.technologyname}
                      </option>
                    ))}
                  </select>
                  <select
                    className="form-select mb-2"
                    id="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Duration</option>
                    <option>4 Weeks</option>
                    <option>6 Weeks</option>
                    <option>8 Weeks</option>
                    <option>12 Weeks</option>
                  </select>
                  <input
                    type="datetime-local"
                    className="form-control mb-2"
                    id="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                  />
                  <input
                    type="datetime-local"
                    className="form-control mb-2"
                    id="endDate"
                    value={formData.endDate}
                    readOnly
                  />
                  <input
                    className="form-control mb-2"
                    id="instructorName"
                    placeholder="Instructor Name"
                    value={formData.instructorName}
                    onChange={handleInputChange}
                  />
                  <select
                    className="form-select mb-2"
                    id="meetingPlatform"
                    value={formData.meetingPlatform}
                    onChange={handleInputChange}
                  >
                    <option value="">Meeting Platform</option>
                    <option>Google Meet</option>
                    <option>Zoom</option>
                    <option>Microsoft Teams</option>
                  </select>
                  <input
                    className="form-control mb-2"
                    id="meetingLink"
                    placeholder="Meeting Link"
                    value={formData.meetingLink}
                    onChange={handleInputChange}
                  />
                  <input
                    className="form-control mb-2"
                    id="meetingDays"
                    placeholder="Meeting Days (Mon–Fri)"
                    value={formData.meetingDays}
                    onChange={handleInputChange}
                  />
                  <input
                    className="form-control mb-2"
                    id="meetingTime"
                    placeholder="Meeting Time (7:00 PM – 8:30 PM IST)"
                    value={formData.meetingTime}
                    onChange={handleInputChange}
                  />
                  <textarea
                    className="form-control mb-2"
                    id="description"
                    placeholder="Internship Description"
                    value={formData.description}
                    onChange={handleInputChange}
                  />
                  <input
                    className="form-control mb-2"
                    id="tools"
                    placeholder="Tools & Technologies"
                    value={formData.tools}
                    onChange={handleInputChange}
                  />
                  <input
                    type="number"
                    className="form-control mb-2"
                    id="fee"
                    placeholder="Internship Fee (₹)"
                    value={formData.fee}
                    onChange={handleInputChange}
                  />
                  <select
                    className="form-select mb-2"
                    id="certificateProvided"
                    value={formData.certificateProvided}
                    onChange={handleInputChange}
                  >
                    <option value="">Certificate Provided</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                  <select
                    className="form-select"
                    id="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="">Status</option>
                    <option>Upcoming</option>
                    <option>Open</option>
                    <option>Closed</option>
                  </select>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-secondary" data-bs-dismiss="modal">
                    Cancel
                  </button>
                  <button className="btn btn-primary" type="submit">
                    Save Internship
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* End Modal */}
      </div>
    </div>
  );
};

export default InternshipPrograms;
