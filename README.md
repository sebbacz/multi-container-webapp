## Overview

This project demonstrates a secure, multi-container web application infrastructure using Docker Compose.  
It includes a Java backend, a React frontend, a PostgreSQL database, an Nginx reverse proxy, and automated SSL certificate.

---

### Author: Sebastian Gondek

## Showcase: How the App Works

### 1. Secure Multi-Container Setup

- **Nginx** acts as a reverse proxy 
- **Certbot**  SSL certificates.
- **React frontend** is served as static files by Nginx.
- **Java Spring backend** exposes REST API endpoints, accessible via `/api/`.
- **PostgreSQL database**  

### 2. **API Endpoints**

- `GET /api/boxers` — Returns all boxers from the database.
- `POST /api/match` — Accepts JSON `{ "boxer1": id, "boxer2": id }` and returns `{ "winner": "Name" }`.

### 3. Database Integration

- The backend uses Spring Data JPA to connect to the PostgreSQL database.
- Example endpoints:
  - `GET /api/messages` — fetches all messages from the database.
  - `POST /api/messages` — adds a new message to the database.
- Data persists even if containers are restarted, thanks to Docker volumes.


### 4. Deployment & Cloud Readiness

- The app is fully deployable both locally and on Azure.
- DNS  - DUCKDNS points to the public IP of the Azure VM.
- Ports 80 and 443 are open for HTTP/HTTPS traffic.

---

## Showcase

1. **Containers**
   - Run `docker ps` to display all services: nginx, frontend, backend, db, certbot.


. **Backend API**
 
   - Open browser DevTools (Network tab) to show `/api/boxers` and `/api/match` requests.
   - Optionally, use `curl`:
     ```sh
     curl https://sebgon.duckdns.org/api/boxers
     curl -X POST https://sebgon.duckdns.org/api/match -H "Content-Type: application/json" -d '{"boxer1":1,"boxer2":2}'
     ```

---

## Setup & Deployment

### . Prerequisites

- Docker & Docker Compose installed.
- Domain name (e.g., `sebgon.duckdns.org`) 
- Open ports 80 and 443 

### . Build and Run / 

```sh
docker compose --env-file .env up --build
docker compose up -d
docker copose-down
```

### 5. Access the Application

- Frontend: https://sebgon.duckdns.org , 


- Database: Internal only (`sebgon-db`)

---

## Design Choices

- **Multi-stage builds** reduce image size and improve security.
- **Nginx** handles SSL and routing, simplifying backend/frontend deployment.
- **Certbot** automates SSL certificate management.
- **Environment variables** make configuration flexible for local/cloud.
- **Custom network** (`sebgon-net`) isolates containers.
- **Volume** (`sebgon-db-data`) ensures database persistence.

## Communication Between Layers

---

### 1. User (Browser) → Nginx (Reverse Proxy)
- The user accesses the app via [https://sebgon.duckdns.org](https://sebgon.duckdns.org).
- All HTTP/HTTPS requests first go to the Nginx container.

### 2. Nginx → Frontend or Backend
- **Frontend:**  
  - Requests to `/` (except `/api/`) are routed by Nginx to the React frontend container, which serves the static web app.
- **Backend:**  
  - Requests to `/api/` are routed by Nginx to the Java Spring Boot backend container.

### 3. Frontend (React) → Backend (Spring Boot)
- The React app, running in the browser, makes HTTP requests (e.g., `fetch('/api/boxers')`) to the backend API via Nginx.
- Nginx forwards these `/api/` requests to the backend container.

### 4. Backend (Spring Boot) → Database (PostgreSQL)
- The backend uses Spring Data JPA to connect to the PostgreSQL database container over the internal Docker network.
- All data (boxers, matches) is read from or written to the database.

---



