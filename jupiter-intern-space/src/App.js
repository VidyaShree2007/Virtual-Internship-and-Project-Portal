import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Components/Login/login";
import Signup from "./Components/Signup/Signup";
import ForgotPassword from "./Components/forgot-password/forgot-password";

// Admin Components
import Navbar from "./Components/Admin-Navbar/admin-navbar";
import CollegeManagement from "./Components/college-management/college-management";
import InternManagement from "./Components/intern-management/intern-management";
import InternshipTechnologies from "./Components/internship-technologies/internship-technologies";
import AcademicProject from "./Components/academic-project/academic-project";
import AdminDashboard from "./Components/Dashboard/dashboard";
import Certificatemanagement from "./Components/certificate-management/certificate-management";
import InternshipPrograms from "./Components/Internship/InternshipPrograms";
import InternshipOutcomes from "./Components/InternshipOutcomes/InternshipOutcomes";
import Paymentmanagement from "./Components/PaymentManagement/PaymentManagement";

// Intern Components
import InternDashboard from "./Components/Intern-dashboard/Dashboard";
import InternNavbar from "./Components/Intern-Navbar/Navbar";
import BrowseInternships from "./Components/BrowseInternships/BrowseInternships";
import BrowseProjects from "./Components/BrowseProjects/BrowseProjects";
import InternshipEnrollments from "./Components/InternshipEnrollments/InternshipEnrollments";
import InternInternshipOutcomes from "./Components/Intern-InternshipOutcomes/Intern-Internship-Outcomes";
import ProjectEnrollments from "./Components/ProjectEnrollments/ProjectEnrollments";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/college-management" element={<CollegeManagement />} />
        <Route path="/intern-management" element={<InternManagement />} />
        <Route
          path="/internship-technologies"
          element={<InternshipTechnologies />}
        />
        <Route
          path="/academic-projects"
          element={<AcademicProject />}
        />
        <Route path="/internship-programs" element={<InternshipPrograms />} />
        <Route
          path="/certificate-management"
          element={<Certificatemanagement />}
        />
        <Route path="/payment-management" element={<Paymentmanagement />} />

        {/* ✅ Internship Outcomes */}
        <Route
          path="/internship-outcomes"
          element={<InternshipOutcomes />}
        />

        {/* Intern Routes */}
        <Route path="/intern-dashboard" element={<InternDashboard />} />
        <Route path="/intern-navbar" element={<InternNavbar />} />
        <Route path="/browse-internships" element={<BrowseInternships />} />
        <Route path="/browse-projects" element={<BrowseProjects />} />
        <Route path="/my-internships" element={<InternshipEnrollments />} />
        <Route path="/my-projects" element={<ProjectEnrollments />} />
        <Route path="/intern-Outcomes" element={<InternInternshipOutcomes />} />
      </Routes>
    </Router>
  );
}

export default App;
