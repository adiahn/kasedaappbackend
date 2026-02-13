# Kaseda App Backend (Central Registry)

This is the central registry backend for the Kaseda mobile app ecosystem. It serves as a dynamic directory service, allowing the mobile app to discover available projects and their APIs dynamically.

## Tech Stack
- Node.js & Express
- MongoDB (Atlas)
- Mongoose

## API Endpoints
- `GET /api/v1/projects`: List all enabled projects.
- `POST /api/v1/projects`: Create a new project.
- `PUT /api/v1/projects/:id`: Update a project.
- `DELETE /api/v1/projects/:id`: Delete a project.

## Local Setup
1. Clone the repository.
2. `npm install`
3. Create `.env` with `MONGODB_URI` and `PORT`.
4. `npm run seed` to populate initial data.
5. `npm run dev` to start the server.
