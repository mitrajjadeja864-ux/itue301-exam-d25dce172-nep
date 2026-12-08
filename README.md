# MediSlot – Clinic Appointment Booking System

**ITUE301 Practical Examination – Set B**

| Student Details | Information |
|---|---|
| Name | Mitrajsinh Jadeja |
| Roll Number | D25DCE172 |
| Project | MediSlot Clinic Appointment Booking System |
| Technology | MERN Stack |
| Repository | [GitHub Repository](https://github.com/mitrajjadeja864-ux/itue301-exam-d25dce172-nep) |

## 1. Project Overview

MediSlot is a clinic appointment booking system developed using the MERN stack. It allows patients to log in, view available doctors, book appointments, and manage their appointments.

The backend provides REST APIs using Node.js and Express.js, while MongoDB stores user, doctor, and appointment information.

## 2. Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcryptjs
- Axios
- NodeCache

## 3. Project Structure

```text
MediSlot/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── events/
│   ├── listeners/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 4. Features

- Patient login and registration
- JWT-based authentication
- Password hashing using bcryptjs
- Doctor listing
- Appointment booking
- Appointment cancellation
- Patient appointment history
- Appointment status management
- In-person and video consultation types
- Video consultation fee calculated at 80% of the regular fee
- Lazy loading of the DoctorPanel component

## 5. Database Design

The application uses MongoDB with three main collections.

### User

Stores patient and doctor account details.

Fields:
- name
- email
- password
- phone
- role

### Doctor

Stores doctor information.

Fields:
- name
- specialization
- consultationFee
- isAvailable

### Appointment

Stores appointment details.

Fields:
- appointmentNo
- patientId
- doctorId
- date
- timeSlot
- visitType
- fee
- status

## 6. REST API Endpoints

Base URL: `http://localhost:5000/api/v1`

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a user |
| POST | /auth/login | Login |
| GET | /doctors | Get available doctors |
| POST | /doctors | Add a doctor |
| POST | /appointments | Book an appointment |
| GET | /appointments/my | Get patient appointments |
| PATCH | /appointments/:appointmentNo/cancel | Cancel appointment |
| GET | /appointments | Get all appointments |
| PATCH | /appointments/:id/status | Update appointment status |

## 7. Richardson Maturity Model

The implemented API targets **Richardson Maturity Model Level 2**.

- Level 0: HTTP is used as a transport mechanism.
- Level 1: Resources are identified using separate URLs.
- Level 2: HTTP methods such as GET, POST and PATCH are used with HTTP status codes.
- Level 3: HATEOAS links guide clients through available actions.

MediSlot uses resource-based URLs and HTTP methods to perform operations. HATEOAS is not implemented.

## 8. Installation and Run Steps

### Requirements

- Node.js
- npm
- MongoDB Atlas account
- Git

### Clone the repository

```bash
git clone https://github.com/mitrajjadeja864-ux/itue301-exam-d25dce172-nep.git
cd itue301-exam-d25dce172-nep
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 9. Bundle Size Analysis

The DoctorPanel component is configured for lazy loading using React.lazy and Suspense.

This allows the component to be loaded separately instead of being included in the initial application load.

| Measurement | Actual Result |
|---|---|
| Initial JavaScript bundle | To be measured using Vite build output |
| DoctorPanel separate chunk | To be measured using Vite build output |
| Total build size | To be measured using Vite build output |

Run the following command inside the frontend directory:

```bash
npm run build
```

Record the actual sizes displayed in the build output.

## 10. Cache Timing Analysis

NodeCache is included in the backend with a configured TTL of 60 seconds.

| Cache Measurement | Expected Configuration |
|---|---|
| Cache TTL | 60 seconds |
| Cache MISS | First uncached request |
| Cache HIT | Repeated request with a valid cached entry |

**Implementation note:** Cache read/write operations and `X-Cache` response headers must be implemented and tested before recording actual MISS/HIT timings.

## 11. Scaling Analysis

The application can be scaled in the following ways:

1. Deploy the frontend separately using a static hosting service.
2. Deploy the backend on a Node.js hosting platform.
3. Use MongoDB Atlas for managed database hosting.
4. Add database indexes to improve appointment search performance.
5. Use Redis for shared caching when multiple backend instances are running.
6. Use load balancing to distribute incoming API requests.
7. Add pagination for large appointment lists.

A distributed cache is more suitable than local NodeCache when the application runs on multiple server instances.

## 12. Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes require authentication.
- Doctor routes use role-based middleware.
- Environment variables store sensitive configuration.
- Actual `.env` files should not be uploaded to GitHub.

## 13. Testing Evidence

The following screenshots should be added to the practical report after testing:

1. My Appointments page showing status badges and both filters.
2. Postman successful appointment booking response (201).
3. Postman double-booking response (409).
4. Vite build output showing the DoctorPanel chunk.
5. Network tab using Slow 3G.
6. Postman cache headers showing MISS and HIT.
7. Console output showing asynchronous reminder execution.
8. MongoDB Atlas showing a saved Appointment document.

## 14. Conclusion

MediSlot demonstrates the development of a clinic appointment booking application using the MERN stack. It provides user authentication, doctor management, appointment booking, and appointment tracking through a React frontend and Express REST API.

The project demonstrates database integration, REST API development, authentication, middleware, and frontend-backend communication.
