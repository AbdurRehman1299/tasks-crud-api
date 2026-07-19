# 🚀 Task API

A simple **Task CRUD API** built with **Node.js** and **Express 5** using **ES Modules**. This project demonstrates the four basic CRUD (Create, Read, Update, Delete) operations with an in-memory data store and includes interactive API documentation using **Swagger UI**.

> **Note:** This project uses in-memory storage only. No database is required.

---

## 📌 Features

- ✅ Create tasks
- 📋 View all tasks
- 🔍 View a single task by ID
- ✏️ Update existing tasks
- 🗑️ Delete tasks
- ❤️ Health check endpoint
- 📖 Interactive Swagger API documentation

---

## 🛠️ Tech Stack

- **Node.js**
- **Express 5**
- **ES Modules**
- **Built-in Express JSON Parser**
- **swagger-ui-express**
- **OpenAPI (openapi.json)**

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| express | Web framework |
| swagger-ui-express | Swagger UI integration |

---

## 📋 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or later recommended)
- **npm**

Verify installation:

```bash
node -v
npm -v
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/AbdurRehman1299/tasks-crud-api.git
```

Navigate into the project directory:

```bash
cd tasks-crud-api
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Running the Server

Start the application:

```bash
npm start
```

The API will be available at:

```
http://localhost:3000
```

---

# 📚 API Documentation

## Base URL

```
http://localhost:3000
```

---

## Endpoints

| Method | Endpoint | Description | Request Body | Successful Response |
|---------|----------|-------------|--------------|---------------------|
| GET | `/` | API information | None | API metadata and available endpoints |
| GET | `/health` | Health check | None | Status message |
| GET | `/tasks` | Get all tasks | None | Array of tasks |
| GET | `/tasks/:id` | Get task by ID | None | Task object |
| POST | `/tasks` | Create a task | `{ "title": "Task title" }` | Newly created task |
| PUT | `/tasks/:id` | Update a task | `{ "title": "New title", "done": true }` | Updated task |
| DELETE | `/tasks/:id` | Delete a task | None | Success message |

---

# 📌 API Examples

## 1. API Information

### Request

```bash
curl http://localhost:3000/
```

### Response

```json
{
  "name": "Task API",
  "version": "1.0.0",
  "endpoints": [
    "/tasks"
  ]
}
```

---

## 2. Health Check

### Request

```bash
curl http://localhost:3000/health
```

### Response

```json
{
  "status": "ok"
}
```

---

## 3. Get All Tasks

### Request

```bash
curl http://localhost:3000/tasks
```

### Response

```json
[
    { 
        id: 1,
        title: "Learn Express", 
        done: false
    },
    { 
        id: 2,
        title: "Build API",
        done: false
    },
    { 
        id: 3,
        title: "Read Swagger Docs",
        done: true
    },
]
```

---

## 4. Get Task by ID

### Request

```bash
curl http://localhost:3000/tasks/1
```

### Response

```json
{
  "id": 1,
  "title": "Learn Express",
  "done": false
}
```

---

## 5. Create Task

### Request

```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d '{"title":"Build CRUD API"}'
```

### Response

```json
{
  "id": 4,
  "title": "Build CRUD API",
  "done": false
}
```

---

## 6. Update Task

### Request

```bash
curl -X PUT http://localhost:3000/tasks/4 \
-H "Content-Type: application/json" \
-d '{"title":"Complete CRUD API","done":true}'
```

### Response

```json
{
  "id": 4,
  "title": "Complete CRUD API",
  "done": true
}
```

---

## 7. Delete Task

### Request

```bash
curl -X DELETE http://localhost:3000/tasks/2
```

### Response

```json
{
  "message": "Task deleted successfully"
}
```

---

# 📖 Swagger UI

Interactive API documentation is available through Swagger UI.

After starting the server, open:

```
http://localhost:3000/docs
```

Swagger reads the API specification from **openapi.json**, allowing you to:

- Browse available endpoints
- View request and response schemas
- Execute API requests directly from the browser

---

# 📂 Project Structure

```
task-api/
│
├── .gitignore
|── app.js
├── openapi.json
├── package.json
├── package-lock.json
└── README.md
```

---

# 📝 Notes

- This project uses **in-memory storage** only.
- No database is connected.
- All tasks are **lost when the server restarts**.
- The API listens on **Port 3000** by default.

---

# 📄 License

This project is intended for educational and learning purposes.