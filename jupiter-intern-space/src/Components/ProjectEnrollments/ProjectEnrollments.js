import React, { useEffect, useState } from "react";
import Navbar from "../Intern-Navbar/Navbar";
import "./ProjectEnrollments.css";

const ProjectEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Payment Modal State
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paymentMode, setPaymentMode] = useState("");

  // Card Details State
  const [cardDetails, setCardDetails] = useState({
    name: "",
    number: "",
    expMonth: "",
    expYear: "",
    cvv: ""
  });

  // ✅ Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  const [paidProjectTitles, setPaidProjectTitles] = useState([]);

  useEffect(() => {
    if (!userId) {
      setError("User not logged in");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const [projectsRes, enrolledIdsRes, paymentsRes, userPaymentsRes] = await Promise.all([
          fetch("http://localhost:8080/admedic-projects/all"),
          fetch(
            `http://localhost:8080/project-enrollments/user/${userId}/project-ids`
          ),
          fetch("http://localhost:8080/api/userpayments/all"), // Updated endpoint
          fetch(`http://localhost:8080/api/userpayments/user/${userId}`), // Fetch user payments
        ]);

        if (!projectsRes.ok) throw new Error("Failed to fetch projects");
        if (!enrolledIdsRes.ok)
          throw new Error("Failed to fetch enrolled project IDs");
        if (!paymentsRes.ok) throw new Error("Failed to fetch payments");
        if (!userPaymentsRes.ok) throw new Error("Failed to fetch user payments");

        const projectsData = await projectsRes.json();
        const enrolledIdsData = await enrolledIdsRes.json();
        const paymentsData = await paymentsRes.json();
        const userPaymentsData = await userPaymentsRes.json();

        setPayments(paymentsData);

        // Filter projects based on enrolled IDs
        const myProjects = projectsData.filter((project) =>
          enrolledIdsData.includes(project.id)
        );

        setEnrollments(myProjects);

        // Extract titles of paid projects
        const paidTitles = userPaymentsData
          .filter((p) => p.paymentStatus === "SUCCESS")
          .map((p) => p.projectTitle);
        setPaidProjectTitles(paidTitles);

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const handlePaymentClick = (project) => {
    setSelectedProject(project);
    setShowModal(true);
    setPaymentMode(""); // Reset selection
    setCardDetails({ name: "", number: "", expMonth: "", expYear: "", cvv: "" });
  };

  const handleCardInputChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({ ...cardDetails, [name]: value });
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!paymentMode) {
      alert("Please select a payment mode");
      return;
    }

    if (paymentMode === "Card") {
      if (!cardDetails.name || !cardDetails.number || !cardDetails.cvv) {
        alert("Please fill in all card details");
        return;
      }
    }

    try {
      const paymentData = {
        projectTitle: selectedProject.technologyname,
        projectPrice: getPrice(selectedProject),
        paymentMode: paymentMode,
        cardName: paymentMode === "Card" ? cardDetails.name : null,
        cardNumber: paymentMode === "Card" ? cardDetails.number : null,
        expMonth: paymentMode === "Card" ? cardDetails.expMonth : null,
        expYear: paymentMode === "Card" ? cardDetails.expYear : null,
        cvv: paymentMode === "Card" ? cardDetails.cvv : null,
        paymentStatus: "SUCCESS", // The backend also sets this, but sending it for completeness if needed or as per model
      };

      const response = await fetch(`http://localhost:8080/api/userpayments/save/${userId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      });

      if (response.ok) {
        alert(`Payment of ₹${getPrice(selectedProject)} via ${paymentMode} successful for ${selectedProject.technologyname}!`);
        setShowModal(false);
        // Update local state to reflect payment
        setPaidProjectTitles((prev) => [...prev, selectedProject.technologyname]);
      } else {
        const errorText = await response.text();
        alert(`Payment failed: ${errorText}`);
      }
    } catch (error) {
      console.error("Payment Error:", error);
      alert("An error occurred while processing the payment.");
    }
  };

  const getPrice = (project) => {
    const payment = payments.find(
      (p) => p.projectTitle === project.technologyname
    );
    return payment ? payment.projectPrice : "N/A";
  };

  return (
    <>
      <Navbar />
      <div className="container project-enrollment-container">
        <h2 className="mb-4 fw-bold">My Enrolled Projects</h2>

        {loading && <p className="text-center">Loading enrollments...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row">
          {!loading && enrollments.length > 0
            ? enrollments.map((project) => (
              <div className="col-lg-4 col-md-6 mb-4" key={project.id}>
                <div className="card project-card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-primary">
                      {project.technologyname}
                    </h5>

                    <p className="card-text text-muted small">
                      {project.description}
                    </p>

                    <div className="mt-auto">
                      {paidProjectTitles.includes(project.technologyname) ? (
                        <button className="btn btn-secondary w-100" disabled>
                          Paid ✅
                        </button>
                      ) : (
                        <button
                          className="btn btn-primary w-100"
                          onClick={() => handlePaymentClick(project)}
                        >
                          Make Payment
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
            : !loading && (
              <p className="text-center">
                You have not enrolled in any projects yet.
              </p>
            )}
        </div>
      </div>

      {/* Payment Modal */}
      {showModal && selectedProject && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Payment for {selectedProject.technologyname}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body payment-modal-content">
                <p className="lead text-center mb-4">
                  Amount: <strong>₹ {getPrice(selectedProject)}</strong>
                </p>

                <form onSubmit={handlePay}>
                  <div className="mb-3">
                    <label className="form-label">Select Payment Mode</label>
                    <select
                      className="form-select"
                      value={paymentMode}
                      onChange={(e) => setPaymentMode(e.target.value)}
                    >
                      <option value="">-- Select --</option>
                      <option value="Card">Cards (Credit/Debit)</option>
                      <option value="UPI">UPI</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>

                  {/* Card Payment Form */}
                  {paymentMode === "Card" && (
                    <div className="payment-form-container">
                      <div className="icon-container">
                        <i className="bi bi-credit-card-2-front text-primary"></i>
                        <i className="bi bi-credit-card text-success"></i>
                        <i className="bi bi-credit-card-2-back text-warning"></i>
                      </div>
                      <div className="payment-input-group">
                        <label htmlFor="cname">Name on Card</label>
                        <input type="text" id="cname" name="name" value={cardDetails.name} onChange={handleCardInputChange} placeholder="John More Doe" required />

                        <label htmlFor="ccnum">Credit card number</label>
                        <input type="text" id="ccnum" name="number" value={cardDetails.number} onChange={handleCardInputChange} placeholder="1111-2222-3333-4444" required />

                        <label htmlFor="expmonth">Exp Month</label>
                        <input type="text" id="expmonth" name="expMonth" value={cardDetails.expMonth} onChange={handleCardInputChange} placeholder="September" required />

                        <div className="row">
                          <div className="col-50">
                            <label htmlFor="expyear">Exp Year</label>
                            <input type="text" id="expyear" name="expYear" value={cardDetails.expYear} onChange={handleCardInputChange} placeholder="2026" required />
                          </div>
                          <div className="col-50">
                            <label htmlFor="cvv">CVV</label>
                            <input type="text" id="cvv" name="cvv" value={cardDetails.cvv} onChange={handleCardInputChange} placeholder="352" required />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI Payment Scanner */}
                  {paymentMode === "UPI" && (
                    <div className="scanner-container">
                      <h5>Scan QR Code to Pay</h5>
                      <div className="scanner-placeholder">
                        {/* Using a sample QR code API for demonstration */}
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=merchant@upi&pn=JupiterInternSpace&am=${getPrice(selectedProject)}&tn=ProjectEnrollment`}
                          alt="UPI QR Code"
                        />
                      </div>
                      <p className="text-muted small">Scan with any UPI App (GPay, PhonePe, Paytm)</p>
                    </div>
                  )}

                  {/* Cash Payment Info */}
                  {paymentMode === "Cash" && (
                    <div className="alert alert-info text-center">
                      Please pay the amount of <strong>₹{getPrice(selectedProject)}</strong> at the front desk or to the administrator to confirm your enrollment.
                    </div>
                  )}

                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-success">
                      {paymentMode === "Cash" ? "Confirm Payment" : "Pay Now"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectEnrollments;
