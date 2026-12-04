# EventSphere Backend API

Node.js / Express / MongoDB backend for the EventSphere Management System.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Auth**: JWT (jsonwebtoken) + bcryptjs
- **Validation**: express-validator
- **Dev Tool**: nodemon

## Project Structure

```
backend/
├── server.js                  # Entry point
├── .env                       # Environment variables
├── .env.example               # Template
└── src/
    ├── config/
    │   └── db.js              # MongoDB connection
    ├── constants/
    │   └── roles.js           # Role constants
    ├── models/
    │   ├── User.js
    │   ├── AttendeeProfile.js
    │   ├── ExhibitorProfile.js
    │   ├── ExhibitorBooth.js
    │   ├── Event.js
    │   ├── Session.js
    │   ├── Registration.js
    │   ├── SessionRegistration.js
    │   ├── Message.js
    │   └── Notification.js
    ├── middleware/
    │   ├── protect.js         # JWT auth middleware
    │   ├── authorize.js       # RBAC role guard
    │   └── errorHandler.js    # Global error handler
    ├── controllers/
    │   ├── authController.js
    │   ├── userController.js
    │   ├── eventController.js
    │   ├── sessionController.js
    │   ├── registrationController.js
    │   ├── exhibitorController.js
    │   ├── attendeeController.js
    │   ├── messageController.js
    │   ├── notificationController.js
    │   └── adminController.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── eventRoutes.js
    │   ├── sessionRoutes.js
    │   ├── registrationRoutes.js
    │   ├── exhibitorRoutes.js
    │   ├── attendeeRoutes.js
    │   ├── messageRoutes.js
    │   ├── notificationRoutes.js
    │   └── adminRoutes.js
    ├── utils/
    │   ├── AppError.js        # Custom error class
    │   ├── asyncHandler.js    # Async try/catch wrapper
    │   └── generateToken.js   # JWT generator
    └── seed.js                # Database seeder
```

## Setup

### 1. Prerequisites
- Node.js ≥ 18
- MongoDB running locally (`mongod`) or a MongoDB Atlas URI

### 2. Install dependencies
```bash
cd backend
npm install
```

### 3. Configure environment
```bash
# Copy the example file
copy .env.example .env
# Edit .env and set your MONGODB_URI and a strong JWT_SECRET
```

### 4. Seed the database (optional but recommended)
```bash
npm run seed
```

Demo accounts created by the seeder:

| Role      | Email                          | Password     |
|-----------|-------------------------------|--------------|
| Admin     | admin@eventsphere.io           | Admin@1234   |
| Exhibitor | alex@novatech.io               | Exhibitor@1  |
| Attendee  | jordan.mitchell@email.com      | Attendee@1   |

### 5. Start the server

**Development (with hot-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server starts on `http://localhost:5000`.

---

## API Reference

### Base URL
```
http://localhost:5000/api
```

### Health Check
```
GET /api/health
```

### Auth
| Method | Route                        | Access  |
|--------|------------------------------|---------|
| POST   | /auth/register               | Public  |
| POST   | /auth/login                  | Public  |
| GET    | /auth/me                     | Auth    |
| PATCH  | /auth/update-password        | Auth    |

### Events
| Method | Route                              | Access      |
|--------|------------------------------------|-------------|
| GET    | /events                            | Public      |
| GET    | /events/:id                        | Public      |
| POST   | /events                            | Admin       |
| PATCH  | /events/:id                        | Admin       |
| DELETE | /events/:id                        | Admin       |
| GET    | /events/:id/stats                  | Admin       |
| POST   | /events/:eventId/register          | Attendee    |
| GET    | /events/:eventId/registrations     | Admin       |
| GET    | /events/:eventId/sessions          | Auth        |
| POST   | /events/:eventId/sessions          | Admin       |
| GET    | /events/:eventId/booths            | Public      |
| POST   | /events/:eventId/booths            | Admin       |

### Sessions
| Method | Route                        | Access    |
|--------|------------------------------|-----------|
| GET    | /sessions/my                 | Attendee  |
| GET    | /sessions/:id                | Auth      |
| POST   | /sessions/:id/register       | Attendee  |
| DELETE | /sessions/:id/register       | Attendee  |
| PATCH  | /sessions/:id                | Admin     |
| DELETE | /sessions/:id                | Admin     |

### Registrations
| Method | Route                        | Access    |
|--------|------------------------------|-----------|
| GET    | /registrations/my            | Attendee  |
| PATCH  | /registrations/:id/cancel    | Attendee  |
| PATCH  | /registrations/:id/checkin   | Admin     |

### Exhibitors
| Method | Route                        | Access    |
|--------|------------------------------|-----------|
| GET    | /exhibitors                  | Public    |
| GET    | /exhibitors/:id              | Public    |
| GET    | /exhibitors/me/profile       | Exhibitor |
| PATCH  | /exhibitors/me/profile       | Exhibitor |
| GET    | /exhibitors/me/booths        | Exhibitor |
| PATCH  | /exhibitors/booths/:id       | Admin     |

### Attendees
| Method | Route           | Access    |
|--------|-----------------|-----------|
| GET    | /attendees/me   | Attendee  |
| PATCH  | /attendees/me   | Attendee  |
| GET    | /attendees      | Admin     |

### Messages
| Method | Route                            | Access |
|--------|----------------------------------|--------|
| GET    | /messages/conversations          | Auth   |
| GET    | /messages/unread-count           | Auth   |
| GET    | /messages/conversation/:userId   | Auth   |
| POST   | /messages                        | Auth   |

### Notifications
| Method | Route                              | Access |
|--------|------------------------------------|--------|
| GET    | /notifications                     | Auth   |
| PATCH  | /notifications/mark-all-read       | Auth   |
| PATCH  | /notifications/:id/read            | Auth   |
| DELETE | /notifications/:id                 | Auth   |
| POST   | /notifications                     | Admin  |

### Users (Admin)
| Method | Route                        | Access |
|--------|------------------------------|--------|
| GET    | /users                       | Admin  |
| GET    | /users/:id                   | Admin  |
| PATCH  | /users/:id                   | Admin  |
| PATCH  | /users/:id/deactivate        | Admin  |
| PATCH  | /users/:id/activate          | Admin  |

### Admin Dashboard
| Method | Route          | Access |
|--------|----------------|--------|
| GET    | /admin/stats   | Admin  |

---

## Authentication

All protected routes require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

The token is returned from `POST /auth/login` and `POST /auth/register`.

---

## Environment Variables

| Variable       | Description                        | Default                  |
|----------------|------------------------------------|--------------------------|
| PORT           | Server port                        | 5000                     |
| MONGODB_URI    | MongoDB connection string          | mongodb://127.0.0.1:27017/eventsphere |
| JWT_SECRET     | Secret key for signing JWTs        | *(required)*             |
| JWT_EXPIRES_IN | JWT expiry duration                | 7d                       |
| CLIENT_URL     | Frontend URL for CORS              | http://localhost:5173    |
| NODE_ENV       | Environment (development/production) | development            |
