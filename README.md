# Gnosis - Part of Project Ares

Gnosis is a comprehensive, secure academic tracking portal and student dashboard. The application provides modern authentication workflows alongside robust features for academic semester planning, course management, syllabus parsing, lecturing schedules, assignment tracking, study group chats, shared resources, reminders, and integrated media search.

---

## Technical Stack

### Frontend
* HTML5 and CSS3: Dynamic responsive user interface designed with a clean aesthetic, glassmorphism components, and customized variables.
* JavaScript (ES6+): Client-side routing, state management, interactive calendar/statistics dashboards, and splash screen multilingual animations.
* SheetJS (XLSX): Parsing uploaded class schedules and calendars from spreadsheet formats.
* PDF.js: Extracts text content from syllabus documents.
* Lucide Icons and FontAwesome: Vector-based icons.

### Backend
* Node.js and Express: Application server framework.
* MongoDB: Document database for storing user accounts, courses, semesters, assignments, chat messages, and student records.
* Google Auth Library: Verifies ID tokens for Google Single Sign-on (SSO).
* Nodemailer: Dispatches secure One-Time Passwords (OTPs) and automated academic alerts.

---

## Features

### Authentication and User Security
* Standard credential login with secure account verification.
* Multi-factor verification using Nodemailer to dispatch a 6-digit OTP (One-Time Password).
* Google OAuth2 login implementation for secure single sign-on access.
* Secure forgot/reset password flows.
* Multilingual welcome splash screen cipher animation resolving to the Gnosis logo.

### Academic and Course Management
* Semester Planning: Create, edit, and delete semesters to organize courses.
* Course Tracking: View and track subject-specific criteria including current attendance percentage, threshold limits (minimum 75%), and bunk allowance.
* Automated Attendance Monitoring: System alerts sent via email if attendance falls below threshold parameters.
* Syllabus Parser: Drag-and-drop PDF extraction utility to import course modules.

### Student Collaboration and Resources
* Study Groups and Chat: Create real-time chat spaces for different projects or groups.
* Shared Resources: Post files, notes, or links for other student members with upvoting capabilities.
* Assignment Board: Track submission deadlines, statuses, and course associations.
* Reminders and Schedules: Set, update, and remove calendar reminders. Automated reminders are sent for upcoming exams.

### Media Integration
* Music Streaming Engine: Built-in music utility using songs.json metadata, with search filters and trending algorithms.

---

## Codebase Structure

* `server.js`: Express server implementation detailing REST API endpoints, database queries, and Nodemailer email configurations.
* `app.js`: Master client-side script managing DOM manipulation, chart visualization, event handling, and API integration.
* `index.html`: Core HTML structure of the login and student portal screens.
* `style.css`: Unified styling sheet containing the layout system, font definitions, and transition animations.
* `generate_songs.js`: Script to compile and generate static song assets metadata.
* `songs.json`: Metadata storage for the music engine.
* `package.json`: Project manifest specifying dependencies and startup scripts.

---

## Configuration and Installation

### Prerequisites
* Node.js (version 16 or higher)
* MongoDB (local instance or MongoDB Atlas cluster connection string)
* Google Client ID (for OAuth integration)
* Gmail SMTP account (for Nodemailer email alerts)

### Setup Instructions

1. Clone this repository to your local system:
   ```bash
   git clone https://github.com/JRK14/Gnosis---Part-of-Project-Ares.git
   cd Gnosis---Part-of-Project-Ares
   ```

2. Install the necessary dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and configure the environment variables:
   ```env
   PORT=5001
   MONGODB_URI=your_mongodb_connection_uri
   GOOGLE_CLIENT_ID=your_google_client_id
   EMAIL_USER=your_gmail_address
   EMAIL_PASS=your_gmail_app_password
   ```

4. Populate metadata requirements (Optional):
   ```bash
   node generate_songs.js
   ```

---

## Running the Application

To start the server in development mode:
```bash
npm start
```
The server runs on the port specified in your configuration (defaulting to 5001). Access the web application through your browser at http://localhost:5001 (or the configured frontend port).

---

## Core API Endpoints

### Authentication
* `POST /api/login`: Standard user login credentials verification.
* `POST /api/verify-otp`: Verification of the emailed OTP security code.
* `POST /api/google-login`: Google SSO token verification.
* `POST /api/forgot-password`: Generates reset OTP and sends via email.
* `POST /api/reset-password`: Validates reset token and sets new password.

### Semesters and Courses
* `GET /api/semesters`: Retrieves all academic semesters.
* `POST /api/semesters`: Creates a new academic semester.
* `GET /api/courses`: Fetches course list for current semester.
* `POST /api/courses`: Saves new course parameters.

### Collaboration and Features
* `GET /api/shared-resources`: Lists shared documents and links.
* `POST /api/shared-resources/:id/upvote`: Upvotes a specific shared resource.
* `GET /api/assignments`: Retrieves active assignments and statuses.
* `POST /api/chat`: Submits messages to study groups.
* `GET /api/songs/trending`: Returns trending tracks from the music player engine.
