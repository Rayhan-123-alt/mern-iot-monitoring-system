# MERN IoT Dashboard

## 🚀 Project Overview

This project is a portfolio-ready MERN (MongoDB, Express, React, Node) application extended with an IoT simulator to demonstrate end-to-end data collection, real-time streaming, and visualization. It simulates devices sending sensor readings to a Node/Express backend, stores data in MongoDB, and visualizes metrics in a React (Vite + TypeScript) frontend with Tailwind CSS.

Problem statement: IoT systems must reliably ingest, persist, and visualize real-time sensor data while remaining scalable and maintainable. This project provides a compact, realistic example of that workflow for technical interviews and recruiter reviews.

Solution: A modular architecture separating concerns (simulator, API, frontend) with clear run instructions, environment-based configuration, and production-ready patterns suitable for scaling.

## ✨ Key Features
- Real-time sensor ingestion and storage in MongoDB
- REST API for sensor data; WebSocket (or socket-based) streaming for realtime updates
- Responsive React dashboard built with Vite, TypeScript, and Tailwind CSS
- Lightweight device simulator mimicking IoT data flow
- Clear separation of frontend, backend, and simulator for maintainability
- Designed with scalability and production-readiness in mind

## 🏗️ System Architecture

- Frontend: React (Vite) + TypeScript for fast dev builds, Tailwind CSS for utility-first styling, and realtime updates via sockets.
- Backend: Node.js + Express.js exposing REST endpoints and realtime events; stores time-series sensor data in MongoDB.
- IoT / Simulator: Node-based simulator that emits sensor payloads to the backend API or socket endpoint to reproduce device behavior in development.

## 🧰 Tech Stack
- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js, JavaScript/TypeScript (codebase uses Node/Express)
- Database: MongoDB (Atlas or local)
- IoT / Simulator: Node.js scripts that POST events or stream via sockets

## 📁 Folder Structure

```
backend/
  package.json
  server.js
  controllers/
  models/
    SensorData.js
  routes/

frontend/
  package.json
  vite.config.ts
  src/
    main.tsx
    App.tsx
    pages/
      Dashboard.tsx
    components/
      RealtimeChartContainer.tsx
      SensorCard.tsx
      GasIndicator.tsx
      PanicBadge.tsx
    services/
      socket.ts
    types/
      index.ts

simulator/
  deviceSimulator.js
  deleteData.js
  package.json

README.md
```

## 🧭 Getting Started

### Prerequisites
- Node.js (v16+ recommended) and npm/yarn
- MongoDB (Atlas connection string or local instance)

### Installation

Clone the repo and install dependencies for each workspace:

```bash
git clone https://github.com/Rayhan-123-alt/mern-iot-monitoring-system.git
cd mern-iot-monitoring-system

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Simulator
cd ../simulator
npm install
```

### Environment Variables

Create a `.env` file in the `backend` folder with at least the following:

```
MONGO_URI=<your-mongodb-connection-string>
PORT=5000
```

Adjust ports and additional secrets as needed.

### Running the Project

- Start backend (API + realtime):

```bash
cd backend
# dev: nodemon or node
npm run dev   # or `node server.js` / `npm start` depending on scripts
```

- Start frontend (Vite):

```bash
cd frontend
npm run dev
```

- Start simulator (emits fake device data):

```bash
cd simulator
node deviceSimulator.js
# or npm run start if defined
```

Notes:
- The simulator can POST to backend REST endpoints or connect via sockets depending on implementation. Use `deleteData.js` to clear development data if provided.

## 🔌 API Overview (brief)

- GET /api/sensors — list recent sensor data
- POST /api/sensors — ingest new sensor data (used by simulator)
- GET /api/sensors/:id — get a single sensor record

See `backend/routes/` and `backend/controllers/` for the full implementation.

## 📸 Screenshots / Demo

### Dashboard Overview
![Dashboard Overview](assets/screenshots/dashboard.JPG)

### Realtime Sensor Chart
![Realtime Chart](assets/screenshots/realtime-chart.png)

## 🚧 Future Improvements
- Add authentication and per-device API keys
- Add message broker (e.g., MQTT, Kafka) for high-throughput ingestion
- Deploy with containerization (Docker + Kubernetes) and CI/CD
- Add long-term storage and aggregation pipelines for analytics
- Add unit/integration tests and API documentation (OpenAPI)

## 👨‍💻 About the Developer

I build full-stack applications with a focus on scalable, maintainable architectures and data-driven interfaces. I'm open to discussing this project or reviewing similar IoT systems.

## 📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

---

If you'd like, I can also add a small `.env.example`, update npm scripts for clarity, or add a short demo GIF and CI workflow. Would you like me to do any of those next?
