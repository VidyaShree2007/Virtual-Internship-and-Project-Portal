import React, { useEffect, useState } from "react";
import Navbar from "../Admin-Navbar/admin-navbar";
import axios from "axios";
import "./InternshipOutcomes.css";

const OUTCOME_API = "http://localhost:8080/api/internship-outcomes";
const INTERNSHIP_API = "http://localhost:8080/internships/all";

const InternshipOutcomes = () => {
  const [outcomes, setOutcomes] = useState([]);
  const [internships, setInternships] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [file, setFile] = useState(null);

  const [formData, setFormData] = useState({
    internshipTitle: "",
    documentType: "",
  });

  // Fetch outcomes + internships
  useEffect(() => {
    fetchOutcomes();
    fetchInternships();
  }, []);

  const fetchOutcomes = async () => {
    try {
      const res = await axios.get(OUTCOME_API);
      setOutcomes(res.data);
    } catch (err) {
      console.error("Failed to fetch outcomes", err);
    }
  };

  const fetchInternships = async () => {
    try {
      const res = await axios.get(INTERNSHIP_API);
      setInternships(res.data);
    } catch (err) {
      console.error("Failed to fetch internships", err);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const resetForm = () => {
    setFormData({
      internshipTitle: "",
      documentType: "",
    });
    setFile(null);
  };

  const handleAddOutcome = () => {
    resetForm();
    new window.bootstrap.Modal(
      document.getElementById("outcomeModal"),
    ).show();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a document");
      return;
    }

    const data = new FormData();
    data.append("internshipTitle", formData.internshipTitle);
    data.append("documentType", formData.documentType);
    data.append("file", file);

    try {
      await axios.post(`${OUTCOME_API}/upload`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      fetchOutcomes();
      window.bootstrap.Modal.getInstance(
        document.getElementById("outcomeModal"),
      ).hide();
      resetForm();
    } catch (err) {
      console.error("Failed to upload outcome", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this outcome?")) {
      try {
        await axios.delete(`${OUTCOME_API}/${id}`);
        fetchOutcomes();
      } catch (err) {
        console.error("Failed to delete", err);
      }
    }
  };

  const filteredOutcomes = outcomes.filter((o) =>
    o.internshipTitle.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="intern-management-layout">
      <div className="sidebar">
        <Navbar />
      </div>

      <div className="main-content p-4">
        {/* Header */}
        <div className="page-header mb-3">
          <h1>Internship Outcomes</h1>

          <div className="header-actions">
            <input
              type="text"
              className="form-control form-control-sm search-input"
              placeholder="Search by internship..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="btn btn-sm btn-primary add-btn"
              onClick={handleAddOutcome}
            >
              + Add Outcome
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Sl.no</th>
                <th>Internship</th>
                <th>Document Type</th>
                <th>File Path</th>
                <th style={{ width: "120px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOutcomes.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.internshipTitle}</td>
                  <td>
                    <span className="doc-badge">{item.documentType}</span>
                  </td>
                  <td className="file-path">{item.document}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(item.id)}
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
        <div className="modal fade" id="outcomeModal" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Add Internship Outcome</h5>
                  <button className="btn-close" data-bs-dismiss="modal" />
                </div>

                <div className="modal-body">
                  {/* Internship dropdown */}
                  <select
                    className="form-select mb-2"
                    id="internshipTitle"
                    value={formData.internshipTitle}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Internship</option>
                    {internships.map((internship) => (
                      <option
                        key={internship.id}
                        value={internship.title}
                      >
                        {internship.title}
                      </option>
                    ))}
                  </select>

                  {/* Document type dropdown */}
                  <select
  className="form-select mb-2"
  id="documentType"
  value={formData.documentType}
  onChange={handleInputChange}
  required
>
  <option value="">Select Document Type</option>
  <option value="PDF">PDF</option>
  <option value="WORD">Word (DOC / DOCX)</option>
  <option value="IMAGE">Image (PNG / JPG)</option>
  <option value="JPEG">JPEG</option>
</select>

               <input
  type="file"
  className="form-control"
  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
  onChange={handleFileChange}
  required
/>

                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" data-bs-dismiss="modal">
                    Cancel
                  </button>
                  <button className="btn btn-primary" type="submit">
                    Upload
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

export default InternshipOutcomes;
