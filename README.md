# RBS_REDANT Project

This is a backend application for a room booking system using Node.js, Express, and MongoDB.

## Structure
- config/: Database connection.
- controllers/: Request handling logic.
- models/: Mongoose models.
- routes/: API endpoints.
- sampledata/: Seed script for initial data.
- test/: Connection test.
- utils/: Utility functions (e.g., logger, error handler).
- middlewares/: Middleware for auth and errors.
- index.ts: Main server entry point.

## Setup
1. Install dependencies: `npm install`.
2. Set up .env with MONGO_URI.
3. Run `npm run dev` to start in development mode.
4. Run `npm run build` for production build.
5. Run `npm run seed` to seed data.

## Endpoints
- POST /api/v1/rooms: Create a room (v1).
- GET /api/v2/rooms?available=true&minCapacity=10: Get rooms with filter (v2).

## Docker Setup
- Build: `docker build -t rbs-redant .`
- Run: `docker run -d -p 3000:3000 --env-file .env rbs-redant`