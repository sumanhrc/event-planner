# Event Planner - Enhanced Starter Project

This enhanced starter contains a Spring Boot backend (with JWT basics, H2 in-memory DB) and a React frontend (simple pages).
It includes Dockerfile and Jenkinsfile templates to demonstrate CI/CD readiness.

## Quick start (locally)

### Backend
From backend directory, run:
  mvn spring-boot:run
This will start the backend at http://localhost:8080 and H2 console at /h2-console.

### Frontend
From frontend directory, run:
  npm install
  npm start
Frontend will run at http://localhost:3000

## Notes
- JWT implementation is simplified for a starter project — for production, enhance token validation and user loading.
- Replace H2 with MySQL or Postgres for persistent data.
