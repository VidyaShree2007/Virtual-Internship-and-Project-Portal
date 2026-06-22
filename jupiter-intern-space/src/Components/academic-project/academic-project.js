import React, { useState, useEffect } from "react";
import "./academic-project.css";
import Navbar from "../Admin-Navbar/admin-navbar";
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/admedic-projects";

const AcademicProject = () => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    technologyname: "",
    description: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/all`);
      setProjects(response.data);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axios.put(`${API_BASE_URL}/${editingId}`, {
          id: editingId,
          ...formData,
        });
      } else {
        await axios.post(`${API_BASE_URL}/add`, formData);
      }
      await fetchProjects();
      const modalEl = document.getElementById("projectModal");
      const modalInstance = window.bootstrap.Modal.getInstance(modalEl);
      modalInstance.hide();
      resetForm();
    } catch (error) {
      console.error("Error saving project:", error);
    }
  };

  const handleDeleteProject = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        await fetchProjects();
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  const handleUpdateProject = (project) => {
    setFormData({
      technologyname: project.technologyname,
      description: project.description,
    });
    setIsEditing(true);
    setEditingId(project.id);
    new window.bootstrap.Modal(document.getElementById("projectModal")).show();
  };

  const handleAddProject = () => {
    resetForm();
    new window.bootstrap.Modal(document.getElementById("projectModal")).show();
  };

  const resetForm = () => {
    setFormData({
      technologyname: "",
      description: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const filteredProjects = projects.filter((project) =>
    project.technologyname.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="academic-project-layout">
      <div className="sidebar">
        <Navbar />
      </div>
      <div className="main-content p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Academic Projects</h1>
          <button
            className="btn btn-success"
            onClick={handleAddProject}
            id="add-btn"
          >
            + Add Project
          </button>
        </div>

        <input
          type="text"
          className="form-control mb-4"
          placeholder="🔍 Search by Project Name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <table className="table table-hover">
          <thead>
            <tr>
              <th style={{width: "30%"}}>Name</th>
              <th style={{width: "50%"}}>Description</th>
              <th style={{width: "20%"}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project.id}>
                <td>
                  <strong>{project.technologyname}</strong>
                </td>
                <td>{project.description}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary action-btn edit-btn"
                    onClick={() => handleUpdateProject(project)}
                  >
                    ✎ Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger action-btn delete-btn"
                    onClick={() => handleDeleteProject(project.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Bootstrap Modal */}
        <div
          className="modal fade"
          id="projectModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleFormSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    {isEditing ? "Update Project" : "Add New Project"}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label htmlFor="technologyname" className="form-label">
                      Project Name
                    </label>
                    <input
                      type="text"
                      id="technologyname"
                      placeholder="Enter Project name"
                      className="form-control"
                      value={formData.technologyname}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">
                      Project Description
                    </label>
                    <textarea
                      id="description"
                      className="form-control"
                      placeholder="Enter Project Description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* End Bootstrap Modal */}
      </div>
    </div>
  );
};

export default AcademicProject;
