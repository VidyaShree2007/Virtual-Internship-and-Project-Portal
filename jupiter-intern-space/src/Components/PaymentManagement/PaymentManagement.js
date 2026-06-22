import React, { useEffect, useState } from "react";
import Navbar from "../Admin-Navbar/admin-navbar";
import axios from "axios";
import "./PaymentManagement.css";

const PAYMENT_API = "http://localhost:8080/api/payments";
const PROJECT_API = "http://localhost:8080/admedic-projects/all";

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState({
    projectTitle: "",
    projectPrice: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPayments();
    fetchProjects();
  }, []);

  // Fetch all payments
  const fetchPayments = async () => {
    try {
      const res = await axios.get(`${PAYMENT_API}/all`);
      setPayments(res.data);
    } catch (err) {
      console.error("Failed to fetch payments", err);
    }
  };

  // Fetch all projects for dropdown
  const fetchProjects = async () => {
    try {
      const res = await axios.get(PROJECT_API);
      setProjects(res.data);
    } catch (err) {
      console.error("Failed to fetch projects", err);
    }
  };

  // Input change handler
  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      projectTitle: "",
      projectPrice: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  // Open modal for adding new payment
  const handleAddPayment = () => {
    resetForm();
    new window.bootstrap.Modal(document.getElementById("paymentModal")).show();
  };

  // Submit form (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        // Update payment
        await axios.put(`${PAYMENT_API}/update/${editingId}`, formData);
      } else {
        // Add new payment
        await axios.post(`${PAYMENT_API}/add`, formData);
      }

      fetchPayments();
      window.bootstrap.Modal.getInstance(
        document.getElementById("paymentModal")
      ).hide();
      resetForm();
    } catch (err) {
      console.error("Failed to save payment", err);
    }
  };

  // Delete payment
  const handleDelete = async (id) => {
    if (window.confirm("Delete this payment record?")) {
      try {
        await axios.delete(`${PAYMENT_API}/delete/${id}`);
        fetchPayments();
      } catch (err) {
        console.error("Failed to delete payment", err);
      }
    }
  };

  // Edit payment
  const handleEdit = (payment) => {
    setFormData({
      projectTitle: payment.projectTitle,
      projectPrice: payment.projectPrice,
    });
    setIsEditing(true);
    setEditingId(payment.id);
    new window.bootstrap.Modal(document.getElementById("paymentModal")).show();
  };

  // Filter payments by search query
  const filteredPayments = payments.filter((p) =>
    p.projectTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="academic-project-layout">
      <div className="sidebar">
        <Navbar />
      </div>

      <div className="main-content">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">Payment Management</h1>
          <button className="btn btn-success" id="add-btn" onClick={handleAddPayment}>
            + Add Payment
          </button>
        </div>

        {/* Search */}
        <input
          type="text"
          className="form-control search-bar"
          placeholder="🔍 Search by Project Name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {/* Table */}
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Sl.No</th>
              <th>Project Title</th>
              <th>Project Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>
                  <strong>{item.projectTitle}</strong>
                </td>
                <td>₹ {item.projectPrice}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary action-btn update-btn"
                    onClick={() => handleEdit(item)}
                  >
                    ✎ Edit
                  </button>
                  <br></br>
                  <button
                    className="btn btn-sm btn-outline-danger action-btn delete-btn"
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal */}
        <div className="modal fade" id="paymentModal" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">{isEditing ? "Update Payment" : "Add Payment"}</h5>
                  <button className="btn-close" data-bs-dismiss="modal" />
                </div>

                <div className="modal-body">
                  {/* Project Dropdown */}
                  <select
                    className="form-select mb-3"
                    id="projectTitle"
                    value={formData.projectTitle}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Project</option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.technologyname}>
                        {project.technologyname}
                      </option>
                    ))}
                  </select>

                  {/* Price */}
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Project Price"
                    id="projectPrice"
                    value={formData.projectPrice}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="modal-footer">
                  <button className="btn btn-secondary" data-bs-dismiss="modal">
                    Cancel
                  </button>
                  <button className="btn btn-primary" type="submit">
                    {isEditing ? "Update Payment" : "Save Payment"}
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

export default PaymentManagement;
