# Schedule Mate

Schedule Mate is a university timetable sharing app. It lets students build their own weekly schedule, pull real course sections directly from the SFU course catalog, and add friends to view or compare timetables side by side.

## Project Goal

Comparing class schedules with friends usually means screenshotting a timetable or typing it out by hand. Schedule Mate solves this by giving each user an account, a personal editable schedule grid, and a friends list — so anyone can look up a friend's timetable and see how their weeks line up (shared free time, overlapping classes, etc.) without manual copy-pasting.

## Screenshots
**Login Page**
<br>
<br>

**Register Page**
<br>
<br>

**Schedule Add/Delete Page**
<br>
<br>

**Notification Page**
<br>
<br>

**My Page**
<br>
<br>

**Dark Mode**
<br>
<br>

## Tech Stack

**Frontend**
- React + Vite
- React Router
- react-hot-toast
- PWA-ready (manifest + service worker)

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT-based authentication
- bcryptjs for password hashing
- Upstash Redis for rate limiting

## Dataset

Course and section data (departments, course numbers, instructors, meeting days/times) is pulled live from the public [SFU Courses API](https://api.sfucourses.com), which mirrors Simon Fraser University's official course offerings. The backend (`sfuController.js`) proxies and normalizes this data into schedule blocks that can be added directly to a user's timetable. No course data is stored locally — it's fetched per request by term/department/course number.

## Project Structure

```
scheduleMate/
├── backend/
│   └── src/
│       ├── config/        # DB connection, Upstash Redis config
│       ├── controllers/   # auth, schedule, friend, SFU course logic
│       ├── middleware/    # JWT auth guard, rate limiter
│       ├── models/        # Mongoose schemas: User, Schedule, Friend
│       ├── routes/        # Express route definitions
│       └── server.js      # App entry point
├── frontend/
│   └── src/
│       ├── api/           # API client wrappers (auth, schedules, friends, sfu)
│       ├── components/    # Schedule grid, blocks, friend list, forms, etc.
│       ├── context/        # Auth + theme context providers
│       ├── pages/          # Login, Register, Main, Friends, Notifications, MyPage
│       ├── styles/         # Notebook-style theme CSS
│       └── utils/          # JWT decoding, time/color helpers
└── package.json           # Root scripts to build/start both apps together
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- A MongoDB database (e.g. [MongoDB Atlas](https://www.mongodb.com/atlas))
- An [Upstash](https://upstash.com/) Redis instance (for rate limiting)

### 1. Clone the repository

```bash
git clone https://github.com/Pinkbear20056/scheduleMate.git
cd scheduleMate
```

### 2. Configure environment variables

Create `backend/.env`:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
UPSTASH_REDIS_REST_URL=your_upstash_redis_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

Create `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
```

### 3. Install dependencies

```bash
npm install --prefix backend
npm install --prefix frontend
```

### 4. Run in development

```bash
# backend (from /backend)
npm run dev

# frontend (from /frontend, in a separate terminal)
npm run dev
```

The frontend runs on `http://localhost:5173` and talks to the backend on `http://localhost:5000`.

### 5. Production build

From the project root:

```bash
npm run build
npm run start
```

This builds the frontend and serves it from the Express server alongside the API.

## Acknowledgements

- JWT authentication flow (registration/login pattern) adapted from [Kuzma02/MERN-Login-And-Register-With-JSON-Web-Token](https://github.com/Kuzma02/MERN-Login-And-Register-With-JSON-Web-Token)
- Course data provided by the [SFU Courses API](https://api.sfucourses.com) by Brian Rahadi