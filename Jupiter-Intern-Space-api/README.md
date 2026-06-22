# 🔧 Jupiter Intern Space API — Backend

Spring Boot REST API backend for the Virtual Internship and Project Portal.

---

## 🛠 Tech Stack

- **Java 17** — Programming language
- **Spring Boot 3.4.4** — Web framework
- **Spring Data JPA** — ORM for database operations
- **PostgreSQL** — Relational database
- **Spring Mail** — Email service for OTP verification
- **Lombok** — Reduces boilerplate code
- **Maven** — Build and dependency management

---

## 📁 Project Structure

```
Jupiter-Intern-Space-api/
├── src/main/java/Jupiter_Intern_Space_api/
│   ├── JupiterInternSpaceApiApplication.java   # Main entry point
│   ├── Controller/
│   │   ├── UserController.java                 # User registration, login, profile
│   │   ├── InternshipController.java           # CRUD for internships
│   │   ├── InternshipEnrollmentController.java # Enrollment management
│   │   ├── InternshipTechnologyController.java # Technology categories
│   │   ├── InternshipOutcomeController.java    # Internship outcomes
│   │   ├── CollegeController.java              # College management
│   │   └── otpcontroller.java                  # OTP send/verify
│   ├── Model/
│   │   ├── User.java                           # User entity
│   │   ├── Internship.java                     # Internship entity
│   │   ├── InternshipEnrollment.java           # Enrollment entity
│   │   ├── InternshipTechnology.java           # Technology entity
│   │   ├── InternshipOutcome.java              # Outcome entity
│   │   └── College.java                        # College entity
│   ├── Repository/                             # JPA repositories
│   └── service/                                # Business logic
├── src/main/resources/
│   ├── application.properties                  # Configuration
│   └── data.sql                                # Seed/initial data
└── pom.xml                                     # Maven dependencies
```

---

## ⚙️ Prerequisites

| Software | Version | Download |
|---|---|---|
| Java JDK | 17 | [Adoptium](https://adoptium.net/) |
| Maven | 3.8+ | [Maven](https://maven.apache.org/) |
| PostgreSQL | 14+ | [PostgreSQL](https://www.postgresql.org/download/) |

---

## 🚀 How to Run

### 1. Create the Database

Open **pgAdmin** or **psql** and create the database:

```sql
CREATE DATABASE "Intern-Space";
```

### 2. Configure Application Properties

Edit `src/main/resources/application.properties`:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://localhost:5432/Intern-Space
spring.datasource.username=postgres
spring.datasource.password=YOUR_POSTGRES_PASSWORD

# Email Configuration (for OTP)
spring.mail.username=YOUR_EMAIL@gmail.com
spring.mail.password=YOUR_GMAIL_APP_PASSWORD
```

> 💡 **Tip:** To generate a Gmail App Password, go to [Google App Passwords](https://myaccount.google.com/apppasswords).

### 3. Build and Run

```bash
# Using Maven Wrapper (no Maven installation needed)
./mvnw spring-boot:run

# OR on Windows
mvnw.cmd spring-boot:run

# OR using installed Maven
mvn spring-boot:run
```

### 4. Verify

The API will start at **http://localhost:8080**

Test it by opening: `http://localhost:8080/api/internships`

---

## 🏗 Build for Production

```bash
./mvnw clean package
java -jar target/Jupiter-Intern-Space-api-0.0.1-SNAPSHOT.jar
```

---

## 📌 Notes

- The database tables are **auto-created** by JPA (`ddl-auto=update`)
- Initial data is loaded from `data.sql` on startup
- CORS is configured to allow requests from `http://localhost:3000` (React frontend)
