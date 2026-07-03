# Task Tracker MERN App

A responsive MERN stack task tracker with CRUD, validation, filtering, sorting, toast notifications, reusable UI components, and environment-based configuration.

## Features

- Create, read, update, delete tasks
- Form validation on frontend and backend
- REST API with Express
- MongoDB integration with Mongoose
- Filtering by status, priority, and search
- Sorting by due date, created date, title, priority
- Toast-style notifications
- Responsive UI
- Environment variables for API and database URLs

## Project structure

```bash
task-tracker-mern/
├── backend/
└── frontend/
```

## Run locally

### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 2) Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Deployment

### MongoDB Atlas
Create a cluster in MongoDB Atlas and add your connection string as `MONGODB_URI`.

### Backend on Render
- Create a new Web Service from the `backend` folder
- Set `NODE_ENV=production`
- Set `MONGODB_URI`
- Set `CLIENT_URL` to your frontend URL
- Start command: `npm start`

### Frontend on Vercel
- Import the `frontend` folder
- Set `VITE_API_URL` to your backend URL
- Build command: `npm run build`
- Output directory: `dist`

## API endpoints

- `GET /api/tasks`
- `GET /api/tasks/:id`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Query params for list endpoint

- `search`
- `status`
- `priority`
- `sortBy`
- `order`

Example:
`/api/tasks?status=todo&sortBy=dueDate&order=asc`
