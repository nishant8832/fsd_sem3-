# Experiment 12: Student Management System (React + Express + MongoDB) + Docker + Render

Full project located in [`./exp_12_sms_react_express_mongo_render`](./exp_12_sms_react_express_mongo_render):
- `backend/` — Express + MongoDB API + `Dockerfile`
- `frontend/` — React (Vite) UI + `Dockerfile`
- `docker-compose.yml` — Run MongoDB + Backend + Frontend locally
- `render.yaml` — Blueprint for deploying on Render

## Run Locally with Docker
```bash
cd exp_12_sms_react_express_mongo_render
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5000/api/students`
