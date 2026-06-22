import React, { useEffect, useState } from "react";
import Navbar from "../Admin-Navbar/admin-navbar";
import "./dashboard.css";
import {
  FaUniversity,
  FaUserGraduate,
  FaLaptopCode,
  FaFolderOpen,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Dashboard = () => {
  const [collegeCount, setCollegeCount] = useState(0);
  const [internCount, setInternCount] = useState(0);
  const [techCount, setTechCount] = useState(0);
  const [projectCount, setProjectCount] = useState(0);

  const [colleges, setColleges] = useState([]);
  const [interns, setInterns] = useState([]);
  const [technologies, setTechnologies] = useState([]);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/colleges/all")
      .then((res) => res.json())
      .then((data) => {
        setCollegeCount(data.length);
        setColleges(data.slice(0, 5));
      });

    fetch("http://localhost:8080/users/all")
      .then((res) => res.json())
      .then((data) => {
        setInternCount(data.length);
        setInterns(data.slice(0, 5));
      });

    fetch("http://localhost:8080/internship-technologies/all")
      .then((res) => res.json())
      .then((data) => {
        setTechCount(data.length);
        setTechnologies(data.slice(0, 5));
      });

    fetch("http://localhost:8080/admedic-projects/all")
      .then((res) => res.json())
      .then((data) => {
        setProjectCount(data.length);
        setProjects(data.slice(0, 5));
      })
      .catch(() => { });
  }, []);

  // Mock data for graphs matching the project context
  const salesData = [
    { name: 'Jan', interns: 10, projects: 5 },
    { name: 'Feb', interns: 15, projects: 8 },
    { name: 'Mar', interns: 25, projects: 12 },
    { name: 'Apr', interns: 30, projects: 15 },
    { name: 'May', interns: 45, projects: 20 },
    { name: 'Jun', interns: 60, projects: 28 },
    { name: 'Jul', interns: 55, projects: 25 },
    { name: 'Aug', interns: 70, projects: 32 },
    { name: 'Sep', interns: 85, projects: 40 },
    { name: 'Oct', interns: 90, projects: 45 },
    { name: 'Nov', interns: 110, projects: 55 },
    { name: 'Dec', interns: 130, projects: 65 },
  ];

  const pieData = [
    { name: 'Web Dev', value: 400 },
    { name: 'Data Science', value: 300 },
    { name: 'AI/ML', value: 300 },
  ];

  const PIE_COLORS = ['#34bdf1', '#28d094', '#ff9149'];

  return (
    <div className="intern-management-layout">
      {/* Sidebar */}
      <div className="sidebar">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <div className="header-left">
            <h1>Dashboard</h1>
          </div>
          <div className="header-right">
            <span className="user-profile">Admin</span>
          </div>
        </div>

        {/* Statistic Cards */}
        <div className="stats-grid">
          <div className="stat-card green">
            <div className="stat-info">
              <h3>{collegeCount}</h3>
              <p>COLLEGES</p>
              <div className="trend">
                <FaArrowUp /> 12.5%
              </div>
            </div>
            <div className="stat-icon">
              <FaUniversity />
            </div>
          </div>

          <div className="stat-card purple">
            <div className="stat-info">
              <h3>{internCount}</h3>
              <p>INTERNS</p>
              <div className="trend">
                <FaArrowUp /> 8.2%
              </div>
            </div>
            <div className="stat-icon">
              <FaUserGraduate />
            </div>
          </div>

          <div className="stat-card blue">
            <div className="stat-info">
              <h3>{techCount}</h3>
              <p>TECHNOLOGIES</p>
              <div className="trend">
                <FaArrowUp /> 5.7%
              </div>
            </div>
            <div className="stat-icon">
              <FaLaptopCode />
            </div>
          </div>

          <div className="stat-card orange">
            <div className="stat-info">
              <h3>{projectCount}</h3>
              <p>PROJECTS</p>
              <div className="trend">
                <FaArrowDown /> 2.1%
              </div>
            </div>
            <div className="stat-icon">
              <FaFolderOpen />
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="charts-row">
          <div className="chart-container sales-chart">
            <div className="chart-header">
              <h3>Internship Overview</h3>
            </div>
            <div className="chart-body">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="interns" stroke="#28d094" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="projects" stroke="#34bdf1" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                <span><span className="dot green"></span> Interns</span>
                <span><span className="dot blue"></span> Projects</span>
              </div>
            </div>
          </div>

          <div className="chart-container traffic-chart">
            <div className="chart-header">
              <h3>Tech Distribution</h3>
            </div>
            <div className="chart-body">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="chart-legend vertical">
                {pieData.map((entry, index) => (
                  <span key={index}><span className="dot" style={{ backgroundColor: PIE_COLORS[index] }}></span> {entry.name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom-grid">
          <div className="section-container activity-section">
            <div className="section-header">
              <h3>Recent Activity</h3>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="item-icon blue"><FaFolderOpen /></div>
                <div className="item-content">
                  <h4>New project submitted</h4>
                  <p>Project from LMN College</p>
                  <small>7 minutes ago</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="item-icon green"><FaUserGraduate /></div>
                <div className="item-content">
                  <h4>New intern registered</h4>
                  <p>Jane Smith joined the platform</p>
                  <small>15 minutes ago</small>
                </div>
              </div>
              <div className="activity-item">
                <div className="item-icon orange"><FaUniversity /></div>
                <div className="item-content">
                  <h4>College affiliation added</h4>
                  <p>XYZ Institute of Technology</p>
                  <small>1 hour ago</small>
                </div>
              </div>
            </div>
          </div>

          <div className="section-container products-section">
            <div className="section-header">
              <h3>Active Internships</h3>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>PROGRAM</th>
                  <th>INTERNS</th>
                  <th>PROGRESS</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Web Development</td>
                  <td>245</td>
                  <td>85%</td>
                  <td><span className="status-badge active">Active</span></td>
                </tr>
                <tr>
                  <td>Data Science</td>
                  <td>189</td>
                  <td>60%</td>
                  <td><span className="status-badge active">Active</span></td>
                </tr>
                <tr>
                  <td>Mobile App Dev</td>
                  <td>156</td>
                  <td>30%</td>
                  <td><span className="status-badge pending">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

