# 🏥 OPD System (Outpatient Department)

Welcome to the **OPD System**, a robust, modern full-stack web application designed to streamline the operations of an Outpatient Department clinic. Built with cutting-edge technologies, this system implements strict Role-Based Access Control (RBAC), intelligent appointment scheduling, and comprehensive patient consultation tracking.

---

## 🌟 Key Features

### 1. Role-Based Access Control (RBAC)
- **Two User Roles:** The system separates users natively into `PATIENT` and `DOCTOR` categories.
- **Mobile Authentication:** A secure login/registration gateway that strictly authenticates users via a 10-digit mobile number.
- **Dynamic Authorization:** The Angular Route Guards (`CanActivateFn`) immediately reject unauthorized users and bounce them back to the login portal. 
- **Data Isolation:** Doctors only see appointments mapped specifically to them, while Patients only see their personal history.

### 2. Intelligent Appointments Engine
- **Consultant Management:** Admins/Staff can register specialized Doctors into the database.
- **Double-Booking Prevention:** Implemented a strict database-level `@UniqueConstraint` on `(doctor_id, appointment_date_time)`. This ensures that a doctor can never be double-booked for the exact same time slot.
- **Pre-filled Context:** When a logged-in patient opens the "Book Appointment" modal, their `Patient ID` is automatically locked into the payload for maximum data integrity.

### 3. Comprehensive Patient Records
- **Demographic Tracking:** Captures essential data including Name, Age, Unit (Years/Months), strictly enforced `Gender` (Male, Female, Other), and precise `BloodGroup` (e.g., A+, O-).
- **Consultation Vitals:** Doctors can pull up scheduled appointments, conduct the exam, and record critical vitals (Blood Pressure, Temperature, Notes) before officially marking the appointment as "Completed."

### 4. Premium User Experience (UI/UX)
- **Sleek Navbar:** A dynamic, gradient-styled navigation bar that populates tabs based on the logged-in role (e.g., Patients don't see the "Consultations" tab).
- **Profile Dropdown:** An interactive user profile menu displaying the user's name, avatar, mobile number, and a dedicated logout button.
- **Micro-Animations:** Form inputs, modals, and dropdowns feature smooth `fadeIn` and hover animations designed entirely with pure CSS.

---

## 💻 Tech Stack

### Frontend 
- **Framework:** Angular 17+ (Standalone Components, Zoneless Change Detection)
- **Styling:** Vanilla CSS (Zero dependencies, pure CSS variables, modern flexbox/grid)
- **State Management:** LocalStorage & RxJS `BehaviorSubject` for global auth state.

### Backend 
- **Framework:** Spring Boot 3.4.1 (Java 21)
- **Database Architecture:** MySQL 8.0 mapped via Hibernate ORM / Spring Data JPA.
- **API Design:** Highly structured RESTful Controllers and DTOs (Data Transfer Objects) with rigorous Validation constraints.

---

## 🚀 Getting Started

### Prerequisites
1. **Node.js** (v18+ recommended)
2. **Java JDK 21** 
3. **MySQL Server 8+** (Running locally on default port 3306)

### 1. Starting the Backend
1. Open the `/Backend/opd` directory.
2. Ensure you have a MySQL database named `opd_db` created on your machine.
3. Update `application.properties` (if needed) with your MySQL root username and password.
4. Run the Spring Boot application using Maven:
   ```bash
   ./mvnw spring-boot:run
   ```
   *The backend will automatically generate the schema and run on `http://localhost:8080`.*

### 2. Starting the Frontend
1. Open the `/Frontend` directory.
2. Install the necessary NPM dependencies:
   ```bash
   npm install
   ```
3. Start the Angular Development Server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:4200`.

---

## 📌 Usage Guide

1. **First Run:** Upon visiting `http://localhost:4200`, you will be redirected to `/login`.
2. **Create Users:** Click "Need an account? Register". Create at least one **Patient** and one **Doctor (Consultant)**. 
3. **Log in as Doctor:** You will see the "Patients", "Consultants", "Appointments", and "Consultations" tabs. 
4. **Log in as Patient:** You will cleanly see *only* "Consultants" and "Appointments". Book an appointment with the doctor you just created!
