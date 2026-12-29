# Experiment 10: Push MongoDB + Express Project to GitHub

The MongoDB + Express project in [`../exp_09_express_mongodb_api`](../exp_09_express_mongodb_api) follows clean GitHub repository best practices:

- Clean MVC-style folder structure (`config/`, `models/`, `controllers/`, `routes/`, `server.js`)
- `.gitignore` excluding `node_modules/`, `.env`, and log files
- `.env.example` template for environment variables (no secrets committed)
- Comprehensive `README.md` with setup instructions and API routes

## Git Commands Used

```bash
git init
git add .
git commit -m "Add Express + MongoDB Student REST API"
git branch -M main
git remote add origin https://github.com/nishant8832/fsd_sem3-.git
git push -u origin main
```
