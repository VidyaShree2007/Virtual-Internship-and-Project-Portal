# 🎨 Jupiter Intern Space — Frontend

React frontend for the Virtual Internship and Project Portal.

---

## 🛠 Tech Stack

- **React 19.1.0** — UI framework
- **React Router DOM 7.5.3** — Client-side routing and navigation
- **Bootstrap 5.3.6** — Responsive CSS framework
- **React Bootstrap 2.10.9** — Bootstrap components for React
- **Axios 1.9.0** — HTTP client for REST API calls
- **Lucide React** — Modern icon library
- **React Icons** — Additional icons

---

## 📁 Component Structure

```
src/Components/
├── Admin-Navbar/              # Admin navigation bar
├── BrowseInternships/         # Browse & search internships
├── Dashboard/                 # Admin dashboard with analytics
├── Intern-Navbar/             # Intern navigation bar
├── Intern-dashboard/          # Intern home dashboard
├── Internship/                # Internship details & management
├── InternshipEnrollments/     # Enrollment tracking & management
├── Login/                     # Login & registration pages
├── certificate-management/    # Certificate generation & download
├── college-management/        # College CRUD operations
├── forgot-password/           # Password recovery with OTP
├── intern-management/         # Intern profile & resume builder
└── internship-technologies/   # Technology category management
```

---

## ⚙️ Prerequisites

| Software | Version | Download |
|---|---|---|
| Node.js | v18+ (LTS) | [nodejs.org](https://nodejs.org/) |
| npm | v9+ | Included with Node.js |

---

## 🚀 How to Run

### 1. Install Dependencies

```bash
cd jupiter-intern-space
npm install
```

### 2. Start Development Server

```bash
npm start
```

The app will open at **http://localhost:3000**

> **Note:** Make sure the backend API is running on `http://localhost:8080` before starting the frontend.

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start development server on port 3000 |
| `npm test` | Run test suite |
| `npm run build` | Create production build in `/build` folder |
| `npm run eject` | Eject from Create React App (irreversible) |

---

## 🏗 Build for Production

```bash
npm run build
```

The optimized production build will be created in the `build/` folder, ready for deployment.

---

## 📌 Notes

- The frontend communicates with the backend at `http://localhost:8080`
- Bootstrap and React Bootstrap handle responsive layout
- Axios is used for all API calls to the Spring Boot backend
