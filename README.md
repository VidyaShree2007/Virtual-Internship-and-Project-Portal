# 🚀 Virtual Internship and Project Portal

A full-stack web application that provides a comprehensive platform for managing virtual internships, academic projects, workshops, and certificates. Built with **React 19** (Frontend) and **Spring Boot 3.4** (Backend) with **PostgreSQL** as the database.

---

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [How to Clone or Download](#how-to-clone-or-download)
- [Setup and Run](#setup-and-run)
  - [Backend Setup](#backend-setup-spring-boot)
  - [Frontend Setup](#frontend-setup-react)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## 📖 About the Project

The **Virtual Internship and Project Portal** is designed to bridge the gap between educational institutions and the professional world. It allows **admins** to manage internship programs, technologies, colleges, and certificates, while **interns** can browse internships, enroll, track progress, earn certificates, and build resumes.

### Key Modules:
- **Admin Dashboard** — Manage internships, technologies, colleges, enrollments, announcements, and certificates
- **Intern Dashboard** — Browse & enroll in internships/projects, track progress, download certificates
- **OTP-based Authentication** — Secure login with email verification
- **Certificate Management** — Auto-generate and manage certificates for completed programs
- **Resume Builder** — Interns can generate professional resumes from their profile

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 OTP Authentication | Email-based OTP login with forgot password support |
| 📊 Admin Dashboard | Full CRUD for internships, technologies, colleges & enrollments |
| 🎓 Intern Dashboard | Browse internships, enroll, view progress |
| 📜 Certificate Vault | View and download certificates for completed programs |
| 📝 Resume Builder | Generate professional PDF resumes |
| 🏫 College Management | Manage affiliated colleges |
| 💻 Technology Management | Manage internship technology categories |
| 📢 Announcements | Admin can post announcements for interns |
| 🔍 Search & Filter | Search internships and projects with filters |
| 📱 Responsive Design | Works on desktop and mobile devices |

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.1.0 | UI Framework |
| React Router DOM | 7.5.3 | Client-side routing |
| Bootstrap | 5.3.6 | CSS Framework |
| React Bootstrap | 2.10.9 | Bootstrap components for React |
| Axios | 1.9.0 | HTTP client for API calls |
| Lucide React | 0.510.0 | Icon library |
| React Icons | 5.5.0 | Additional icon library |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Spring Boot | 3.4.4 | Java web framework |
| Java | 17 | Programming language |
| Spring Data JPA | - | Database ORM |
| PostgreSQL | - | Relational database |
| Spring Mail | - | Email service (OTP) |
| Lombok | - | Reduce boilerplate code |
| Maven | - | Build tool |

---

## 📁 Project Structure

```
Virtual-Internship-and-Project-Portal/
│
├── Jupiter-Intern-Space-api/          # 🔧 Backend (Spring Boot)
│   ├── src/main/java/
│   │   └── Jupiter_Intern_Space_api/
│   │       ├── Controller/            # REST API Controllers
│   │       │   ├── UserController.java
│   │       │   ├── InternshipController.java
│   │       │   ├── InternshipEnrollmentController.java
│   │       │   ├── InternshipTechnologyController.java
│   │       │   ├── InternshipOutcomeController.java
│   │       │   ├── CollegeController.java
│   │       │   └── otpcontroller.java
│   │       ├── Model/                 # JPA Entity Classes
│   │       ├── Repository/            # Spring Data Repositories
│   │       └── service/               # Business Logic Services
│   ├── src/main/resources/
│   │   ├── application.properties     # App configuration
│   │   └── data.sql                   # Seed data
│   └── pom.xml                        # Maven dependencies
│
├── jupiter-intern-space/              # 🎨 Frontend (React)
│   ├── public/                        # Static assets
│   ├── src/
│   │   ├── Components/
│   │   │   ├── Admin-Navbar/          # Admin navigation
│   │   │   ├── BrowseInternships/     # Internship browsing module
│   │   │   ├── Dashboard/             # Admin dashboard
│   │   │   ├── Intern-Navbar/         # Intern navigation
│   │   │   ├── Intern-dashboard/      # Intern dashboard
│   │   │   ├── Internship/            # Internship details
│   │   │   ├── InternshipEnrollments/ # Enrollment management
│   │   │   ├── Login/                 # Authentication pages
│   │   │   ├── certificate-management/# Certificate features
│   │   │   ├── college-management/    # College CRUD
│   │   │   ├── forgot-password/       # Password recovery
│   │   │   ├── intern-management/     # Intern profiles
│   │   │   └── internship-technologies/ # Technology management
│   │   ├── App.js                     # Main application component
│   │   └── index.js                   # Entry point
│   └── package.json                   # NPM dependencies
│
└── README.md                          # This file
```

---

## ⚙️ Prerequisites

Before you begin, make sure you have the following installed:

| Software | Required Version | Download Link |
|---|---|---|
| **Node.js** | v18+ (LTS) | [https://nodejs.org/](https://nodejs.org/) |
| **npm** | v9+ (comes with Node.js) | Included with Node.js |
| **Java JDK** | 17 | [https://adoptium.net/](https://adoptium.net/) |
| **Maven** | 3.8+ | [https://maven.apache.org/](https://maven.apache.org/) |
| **PostgreSQL** | 14+ | [https://www.postgresql.org/download/](https://www.postgresql.org/download/) |
| **Git** | Latest | [https://git-scm.com/](https://git-scm.com/) |
| **IDE (Backend)** | - | IntelliJ IDEA / Eclipse / VS Code |
| **IDE (Frontend)** | - | VS Code (recommended) |

---

## 📥 How to Clone or Download

### Option 1: Clone with Git (Recommended)

```bash
git clone https://github.com/VidyaShree2007/Virtual-Internship-and-Project-Portal.git
cd Virtual-Internship-and-Project-Portal
```

### Option 2: Download as ZIP

1. Go to [https://github.com/VidyaShree2007/Virtual-Internship-and-Project-Portal](https://github.com/VidyaShree2007/Virtual-Internship-and-Project-Portal)
2. Click the green **"Code"** button
3. Select **"Download ZIP"**
4. Extract the ZIP file to your desired location

---

## 🚀 Setup and Run

### Backend Setup (Spring Boot)

1. **Navigate to the backend directory:**
   ```bash
   cd Jupiter-Intern-Space-api
   ```

2. **Create the PostgreSQL database:**
   ```sql
   -- Open pgAdmin or psql and run:
   CREATE DATABASE "Intern-Space";
   ```

3. **Configure database credentials:**

   Open `src/main/resources/application.properties` and update:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/Intern-Space
   spring.datasource.username=postgres
   spring.datasource.password=YOUR_POSTGRES_PASSWORD
   ```

4. **Configure email service (for OTP):**

   In the same `application.properties`, update:
   ```properties
   spring.mail.username=YOUR_EMAIL@gmail.com
   spring.mail.password=YOUR_APP_PASSWORD
   ```
   > **Note:** Use a [Gmail App Password](https://myaccount.google.com/apppasswords), not your regular Gmail password.

5. **Build and run the backend:**
   ```bash
   # Using Maven Wrapper (recommended)
   ./mvnw spring-boot:run

   # OR using installed Maven
   mvn spring-boot:run
   ```

6. **Backend will start on:** `http://localhost:8080`

---

### Frontend Setup (React)

1. **Navigate to the frontend directory:**
   ```bash
   cd jupiter-intern-space
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Frontend will open on:** `http://localhost:3000`

---

### Running Both Together

> **Important:** Start the **backend first**, then the **frontend**.

```bash
# Terminal 1 — Backend
cd Jupiter-Intern-Space-api
./mvnw spring-boot:run

# Terminal 2 — Frontend
cd jupiter-intern-space
npm install
npm start
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/users/register` | Register a new user |
| `POST` | `/api/users/login` | User login |
| `POST` | `/api/otp/send` | Send OTP to email |
| `GET` | `/api/internships` | Get all internships |
| `POST` | `/api/internships` | Create new internship |
| `GET` | `/api/enrollments` | Get all enrollments |
| `POST` | `/api/enrollments` | Enroll in an internship |
| `GET` | `/api/technologies` | Get all technologies |
| `POST` | `/api/technologies` | Add new technology |
| `GET` | `/api/colleges` | Get all colleges |
| `POST` | `/api/colleges` | Add new college |
| `GET` | `/api/outcomes` | Get internship outcomes |

---

## 🤝 Contributing

Contributions are welcome! Here's how you can contribute:

1. **Fork** the repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Virtual-Internship-and-Project-Portal.git
   ```
3. **Create a feature branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Make your changes** and **commit:**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```
5. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Open a Pull Request** on the original repository

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👩‍💻 Author

**Vidya Shree** — [GitHub Profile](https://github.com/VidyaShree2007)

---

> ⭐ If you found this project helpful, please give it a star on GitHub!
