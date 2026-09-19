# Schedule Mate

Schedule Mate is a university timetable sharing app. It lets students build their own weekly schedule, pull real course sections directly from the SFU course catalog, and add friends to view or compare timetables side by side.

## Project Goal

Comparing class schedules with friends usually means screenshotting a timetable or typing it out by hand. Schedule Mate solves this by giving each user an account, a personal editable schedule grid, and a friends list — so anyone can look up a friend's timetable and see how their weeks line up (shared free time, overlapping classes, etc.) without manual copy-pasting.

## Screenshots
**Login Page**
<img width="2880" height="1527" alt="scheduleMate login" src="https://github.com/user-attachments/assets/dd697f76-2a58-4565-b937-a870c80642c4" />
<br>
<br>

**Register Page**
<img width="2880" height="1532" alt="scheduleMate registration page" src="https://github.com/user-attachments/assets/59f0ac9c-0efd-44d7-9836-0e91e53f23b4" />
<br>
<br>

**Schedule Add/Delete Page**
<img width="2880" height="1527" alt="scheduleMate adding schedule page" src="https://github.com/user-attachments/assets/71f5e08e-a328-4910-8c50-38739895a03b" />
<br>
<br>

**Notification Page**
<img width="2880" height="1515" alt="scheduleMate get notifications" src="https://github.com/user-attachments/assets/728c96a1-c303-444d-8ec6-8b113805705a" />
<br>
<br>

**My Page**
<img width="2880" height="1519" alt="scheduleMate edit mypage" src="https://github.com/user-attachments/assets/e4a1b1bf-cdc7-4a63-ad00-662c984f7aa6" />
<br>
<br>

**Dark Mode**
<img width="2880" height="1524" alt="scheduleMate darkmode" src="https://github.com/user-attachments/assets/361e06d9-df27-41db-8445-02832f8088ba" />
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
- Course data are from the [SFU Courses API](https://api.sfucourses.com) by Brian Rahadi

## License 

This repository is under PolyForm Noncommercial 1.0.0 license. 
<br>
I was lazy to make find my friend's course schedule from the screenshot she sent me in the message.
So I wanted to make a schedule sharing place where reduces time for students to search for each others course schedule.
I made this with SFU course api but this codebase is for all the students in the world who are tired to find their friend's screenshot of the schedule.
<br>
In that sense I chose this license to prevent the situation students have to pay for using this service.
But out of that I'd always love to see what you create from of this codebase.

## Future Plans
- Make more mobile friendly
- Make it possible to update schedules
- Make group function in friends 
- Make a function that shows available time in the selected friends
- etc.
