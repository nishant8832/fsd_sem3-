# Experiment 12: Student Management System (React + Express + MongoDB + Docker + Render)

## Run Locally with Docker Compose
```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000/api/students`

## Deploy on Render
1. Push this repository to GitHub.
2. Create a MongoDB Atlas cluster and copy your connection string.
3. On [Render](https://render.com), click **New -> Blueprint** and select this repository (`render.yaml` is included).
4. Set `MONGO_URI` for `sms-backend` and `VITE_API_URL` (`https://<your-backend>.onrender.com/api/students`) for `sms-frontend`.
