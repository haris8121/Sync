# Realtime Coaching Feed

This project is a fullstack realtime coaching feed application built for the Syncup assessment.

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- Redis
- Socket.IO

### Frontend

- Next.js
- Axios
- Socket.IO Client

## Project Structure

```text
d:/sync
|-- backend
|   |-- src
|   |   |-- config
|   |   |-- constants
|   |   |-- controllers
|   |   |-- models
|   |   |-- routes
|   |   |-- services
|   |   `-- socket
|   `-- .env.example
|-- frontend
|   |-- app
|   |-- components
|   `-- lib
`-- README.md
```

## Features Implemented

- `GET /feed` API
- `POST /feed` API
- MongoDB storage with Mongoose
- Redis caching for `GET /feed`
- Redis cache clearing after `POST /feed`
- Realtime Socket.IO event after feed creation
- Home page to display feeds
- Admin page to add feeds
- Live updates without browser refresh
- Loading and error handling
- Duplicate socket listener protection
- Beginner-friendly code with helpful comments

## How To Run

### 1. Start MongoDB and Redis

Make sure both services are running on your machine.

- MongoDB default: `mongodb://127.0.0.1:27017`
- Redis default: `redis://127.0.0.1:6379`

### 2. Setup backend

```bash
cd backend
copy .env.example .env
npm install
npm run dev
```

Backend will run at `http://localhost:5000`

### 3. Setup frontend

Open a second terminal:

```bash
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

Frontend will run at `http://localhost:3000`

## API Examples

### GET feeds

```http
GET http://localhost:5000/feed
```

### POST new feed

```http
POST http://localhost:5000/feed
Content-Type: application/json

{
  "title": "Morning Motivation",
  "coachName": "Priya",
  "message": "Stay consistent and focus on one improvement at a time."
}
```

## Realtime Flow

1. The home page first calls `GET /feed`.
2. The backend returns cached data from Redis when available.
3. The admin page sends `POST /feed`.
4. The backend saves the feed in MongoDB.
5. The backend clears the Redis cache.
6. The backend emits `feed:created` using Socket.IO.
7. Connected frontend clients receive the new feed instantly.

## Important Notes

- The frontend socket client is created once and reused.
- The home page removes existing `feed:created` listeners before adding a new one.
- This avoids duplicate realtime events during rerenders and reconnects.
