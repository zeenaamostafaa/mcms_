# MCMS — My Course Management System

A full-stack course management platform. Instructors and Teaching Assistants
create and manage courses and lessons, students browse, pay for, enroll in,
and complete courses while submitting and tracking graded assignments, and
admins oversee the entire platform through a dedicated control panel.

Built as two separate applications:
- **`backend/`** — a REST API (Node.js, Express, MongoDB)
- **`frontend/`** — a single-page application (Angular, TypeScript)

---

## Entities

- **User** — role of `admin`, `instructor`, `teacher assistant`, or `student`
- **Course** — created by an instructor; belongs to one instructor
- **Lesson** — belongs to one course; can include text content, a video link,
  and a downloadable resource file
- **Enrollment** — links a student to a course, tracks completion progress (0–100%)
- **Assignment** — a student's submission for a course, with an optional file,
  a grade, and instructor feedback
- **AdminToken** — a one-time invite code an existing admin generates,
  required to register a new admin account

## User Roles & Permissions

| Role                | Permissions |
|---------------------|-------------|
| **Admin**            | Full access — manage all users and roles, manage any course/lesson, generate/revoke admin invite tokens |
| **Instructor**       | Create/edit/delete their own courses and lessons; view and grade submissions for their courses |
| **Teacher Assistant** | Edit any course (cannot create or delete courses); create/edit/delete lessons on any course; view and grade submissions |
| **Student**          | Browse and enroll in courses (via Stripe checkout); view enrolled courses and progress; submit assignments; view grades and feedback |

## Tech Stack

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- Multer for image/file uploads
- Stripe for payment processing
- Nodemailer for password-reset emails
- cors for cross-origin requests from the frontend

**Frontend**
- Angular (standalone components) + TypeScript
- Angular Router, including route guards and nested child routes
- HttpClient with custom interceptors (auth + global error handling)
- Angular Signals (used in the student Dashboard)
- SweetAlert2 for all confirmation/success/error dialogs

---

## Project Structure

```
MCMS/
│── backend/
│     │── controllers/
│     │     ├── auth-controllers.js
│     │     ├── course-controllers.js
│     │     ├── lesson-controllers.js
│     │     ├── enrollment-controllers.js
│     │     ├── assignment-controllers.js
│     │     ├── admin-controllers.js
│     │     ├── admin-token-controllers.js
│     │     └── payment-controllers.js
│     │── middlewares/
│     │     ├── auth-middleware.js   (protect, restrictTo)
│     │     └── upload-middleware.js (Multer config)
│     │── models/
│     │     ├── user-model.js
│     │     ├── course-model.js
│     │     ├── lesson-model.js
│     │     ├── enrollment-model.js
│     │     ├── assignment-model.js
│     │     └── admin-token-model.js
│     │── routes/
│     │     ├── auth-routes.js
│     │     ├── course-routes.js
│     │     ├── lesson-routes.js
│     │     ├── enrollment-routes.js
│     │     ├── assignment-routes.js
│     │     ├── admin-routes.js
│     │     ├── admin-token-routes.js
│     │     └── payment-routes.js
│     │── utils/
│     │     └── send-email.js
│     │── uploads/            (uploaded images/files — not pushed to GitHub)
│     │── .env                 (not pushed to GitHub)
│     │── index.js
│     └── package.json
│
└── frontend/
      │── src/app/
      │     │── guards/
      │     │     └── auth.guard.ts
      │     │── services/
      │     │     ├── auth.service.ts
      │     │     ├── course.service.ts
      │     │     ├── lesson.service.ts
      │     │     ├── enrollment.service.ts
      │     │     ├── assignment.service.ts
      │     │     ├── admin.service.ts
      │     │     ├── payment.service.ts
      │     │     ├── alert.service.ts        (SweetAlert2 wrapper)
      │     │     ├── auth.interceptor.ts
      │     │     └── error.interceptor.ts
      │     │── models/
      │     │     ├── user.ts, course.ts, lesson.ts, enrollment.ts
      │     │── components/
      │     │     └── navbar.ts / navbar.html
      │     │── pages/
      │     │     ├── login/, register/
      │     │     ├── home/, course-details/
      │     │     ├── profile/
      │     │     ├── my-enrollments/, dashboard/, my-grades/
      │     │     ├── my-courses/, manage-course/, my-lessons/
      │     │     ├── admin-panel/ (shell + users-tab + tokens-tab, nested routes)
      │     │     ├── submissions/
      │     │     └── payment-success/
      │     │── app.routes.ts
      │     └── app.config.ts
      │── src/styles.css       (global styles — colors, navbar, cards, forms)
      └── package.json
```

---

## API Routes

### Auth
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/v1/auth/register` | Public | Register as student, instructor, teacher assistant, or admin (admin requires a valid `adminToken`) |
| POST | `/api/v1/auth/login` | Public | Log in with email + password |
| POST | `/api/v1/auth/admin-login` | Public | Admin login using their permanent access token |
| GET | `/api/v1/auth/me` | Logged in | Get the current user's own data |
| PATCH | `/api/v1/auth/update-me` | Logged in | Update own name/phone/profile picture |
| POST | `/api/v1/auth/forgot-password` | Public | Request a password reset code by email |
| POST | `/api/v1/auth/reset-password` | Public | Reset password using the emailed code |

### Courses
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/v1/courses` | Public | Get all courses (supports `?category=` and `?search=`) |
| GET | `/api/v1/courses/my-courses` | Instructor/Admin/TA | Courses this user can manage |
| GET | `/api/v1/courses/:id` | Public | Get one course |
| POST | `/api/v1/courses` | Instructor/Admin | Create a course (with thumbnail upload) |
| PATCH | `/api/v1/courses/:id` | Owner/Admin/TA | Update a course |
| DELETE | `/api/v1/courses/:id` | Owner/Admin | Delete a course |

### Lessons
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/v1/lessons` | Logged in | All lessons — staff see everything, students see only enrolled courses' lessons |
| GET | `/api/v1/lessons/my-lessons` | Instructor/Admin/TA | Lessons this user can manage |
| GET | `/api/v1/courses/:courseId/lessons` | Public | Lessons for one course |
| POST | `/api/v1/courses/:courseId/lessons` | Owner/Admin/TA | Add a lesson (title, content, video URL, resource file) |
| PATCH | `/api/v1/lessons/:id` | Owner/Admin/TA | Update a lesson |
| DELETE | `/api/v1/lessons/:id` | Owner/Admin/TA | Delete a lesson |

### Enrollments
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/v1/enrollments` | Student | Enroll in a course |
| GET | `/api/v1/enrollments/my-enrollments` | Student | Own enrollments, with course details populated |
| PATCH | `/api/v1/enrollments/:id` | Student | Update progress |
| DELETE | `/api/v1/enrollments/:id` | Student | Unenroll |

### Assignments
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/v1/assignments` | Student | Submit an assignment (text + optional file) |
| GET | `/api/v1/assignments/my-submissions` | Student | Own submissions, with grades and feedback |
| GET | `/api/v1/assignments/course/:courseId` | Instructor/Admin/TA | All submissions for a course |
| PATCH | `/api/v1/assignments/:id/grade` | Instructor/Admin/TA | Set a grade and feedback |

### Payments
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| POST | `/api/v1/payments/create-checkout-session` | Student | Starts a Stripe Checkout session for a course |

### Admin
| Method | Route | Access | Description |
|--------|-------|--------|-------------|
| GET | `/api/v1/admin/users` | Admin | All users |
| PATCH | `/api/v1/admin/users/:id` | Admin | Update a user (e.g., change role) |
| DELETE | `/api/v1/admin/users/:id` | Admin | Delete a user |
| POST | `/api/v1/admin-tokens` | Admin | Generate a one-time admin invite token |
| GET | `/api/v1/admin-tokens` | Admin | View token history (creator, used-by status) |
| DELETE | `/api/v1/admin-tokens/:id` | Admin | Revoke/delete a token |

---

## Frontend Pages

| Page | Route | Who |
|------|-------|-----|
| Login | `/login` | Everyone |
| Register | `/register` | Everyone |
| Home | `/home` | Logged in |
| Course Details | `/course/:id` | Logged in |
| Profile | `/profile` | Logged in |
| My Enrollments | `/my-enrollments` | Student |
| Dashboard | `/dashboard` | Student |
| My Grades | `/my-grades` | Student |
| My Courses | `/my-courses` | Instructor/Admin/TA |
| Manage Course | `/manage-course/:id` | Instructor/Admin/TA |
| My Lessons | `/my-lessons` | Instructor/Admin/TA |
| Admin Panel — Users | `/admin-panel/users` | Admin |
| Admin Panel — Tokens | `/admin-panel/tokens` | Admin |
| Submissions | `/submissions?courseId=` | Instructor/Admin/TA |
| Payment Success | `/payment-success` | Student (Stripe redirect target) |

All routes except Login/Register are protected by `authGuard`.

---

## Key Frontend Concepts Used

- **Components** — every page is a standalone Angular component
- **Data binding** — property, event, and two-way (`[(ngModel)]`) binding throughout
- **Control flow** — `*ngIf` / `*ngFor` structural directives
- **Template-driven forms** — Login, Register, course/lesson forms
- **Signals** — `signal()` / `computed()` power the student Dashboard's stats
- **Services** — one dedicated service per resource, all API calls go through them
- **Interceptors** — `authInterceptor` attaches the JWT to every request; `errorInterceptor` catches 401s globally and logs the user out
- **Routing** — route params (`/course/:id`), route guards (`authGuard`), and nested child routes (Admin Panel's Users/Tokens tabs)

---

## Authentication

Every protected route requires a JWT sent in the request header:
```
Authorization: Bearer <token>
```
Tokens are attached automatically by the frontend's `authInterceptor`. Sessions
are stored in `sessionStorage` (not `localStorage`) so each browser tab
requires its own independent login.

## Admin Registration Security

Anyone can self-register as a `student`, `instructor`, or `teacher assistant`,
but registering as `admin` requires a valid, unused `adminToken`. An existing
admin generates this one-time token from the Admin Panel, then shares it with
the person who should become the next admin. The token can only be used once.
Admins also have a separate, permanent `adminAccessToken` for quick login
without email/password.

## Image & File Uploads

- Course thumbnails and user profile pictures: JPG/PNG, max 5MB
- Lesson resource files and assignment submission files: any file type,
  handled via Multer, saved to `/uploads` and served statically

## Payments

Enrollment happens through a real Stripe Checkout session (test mode). On
successful payment, Stripe redirects to `/payment-success`, which finalizes
the enrollment automatically. Test card: `4242 4242 4242 4242`, any future
expiry, any CVC.

---

## How to Run Locally

### Backend
```
cd backend
npm install
```
Create a `.env` file with:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
STRIPE_SECRET_KEY=sk_test_yourkeyhere
CLIENT_URL=http://localhost:4200
EMAIL_HOST=sandbox.smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=your_mailtrap_user
EMAIL_PASS=your_mailtrap_pass
```
```
npm start
```
Runs at `http://localhost:5000`.

### Frontend
```
cd frontend
npm install
ng serve
```
Runs at `http://localhost:4200`.

Both servers must be running at the same time for the app to work.

## Testing

All routes were tested manually using Postman, including successful CRUD
operations, role-based access control (403s for the wrong role), ownership
checks, the admin invite-token flow, image/file uploads, and the Stripe
payment flow end to end. The frontend was tested by walking through every
page as each role (student, instructor, teacher assistant, admin) to confirm
the correct pages, buttons, and data are visible per role.