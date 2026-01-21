# Dockerized Node.js + Express + PostgreSQL Backend

A beginner-friendly yet production-oriented backend project demonstrating how to build, Dockerize, and run a **Node.js + Express CRUD API** with a **PostgreSQL database** using **Docker and Docker Compose**.

This project is ideal for learning **backend development + Docker fundamentals** together.

---

## 🚀 Tech Stack

- **Node.js** – Backend runtime
- **Express.js** – Web framework
- **PostgreSQL** – Relational database
- **Docker** – Containerization
- **Docker Compose** – Multi-container orchestration

---

## 📦 Features

- Express REST API
- PostgreSQL database integration using `pg`
- Dockerized Node.js server
- Dockerized PostgreSQL database
- One-command startup using Docker Compose
- CRUD operations (Create, Read)
- Clean project structure

---

## 📁 Project Structure

```
.
├── server.js            # Express server
├── database.js          # PostgreSQL connection
├── package.json         # Node dependencies & scripts
├── Dockerfile           # Docker config for Node app
├── docker-compose.yml   # Multi-container setup
├── test.rest            # API testing (VS Code REST Client)
└── README.md
```

---

## 🧠 Architecture Overview

```
Browser / Postman
        |
        |  localhost:1300
        v
+---------------------+
| Node.js Container   |
| Express API (3000)  |
+---------------------+
        |
        | Docker internal network
        v
+---------------------+
| PostgreSQL Container|
| database:5432       |
+---------------------+
```

> 📌 Containers communicate using **service names**, not `localhost`.

---


Verify Docker:

```bash
docker --version
docker compose version
```

---

## 🛠️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <repo-url>
cd docker-compose-example
```

---

### 2️⃣ Build the Node.js Docker Image

```bash
docker build -t my-node-app .
```

---

### 3️⃣ Start All Services

```bash
docker compose up
```

This will start:
- Express API container
- PostgreSQL database container

---

## 🔌 API Endpoints

### Test server
```http
GET /
```

### Create database table
```http
GET /setup
```

### Insert data
```http
POST /
Content-Type: application/json

{
  "name": "James",
  "location": "23 Hello World Street"
}
```

### Fetch all records
```http
GET /all
```

---

## 🧪 Testing the API

Use one of the following:

- **Postman**
- **curl**
- **VS Code REST Client** (recommended)

---

## 🔐 Environment Variables

PostgreSQL credentials are defined in `docker-compose.yml`:

```yaml
POSTGRES_USER: user123
POSTGRES_PASSWORD: password123
POSTGRES_DB: db123
```

