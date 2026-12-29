# Experiment 11: Dockerize Node.js + MongoDB App

## Option 1: Build & Run Docker Image Directly

```bash
cd ../exp_09_express_mongodb_api
docker build -f ../exp_11_dockerize_node_mongo/Dockerfile -t student-node-api .
docker run -d -p 5000:5000 -e MONGO_URI="mongodb://host.docker.internal:27017/studentDB" --name student-api student-node-api
```

## Option 2: Run Both Node.js API & MongoDB with Docker Compose

```bash
cd fsd_experiments/exp_11_dockerize_node_mongo
docker compose up --build
```

API will be available at `http://localhost:5000/students`.
