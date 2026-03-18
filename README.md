# M5 - Project

# Task Manager API

A simple API built with Node.js + Express to manage users, tasks, tags and comments.
Data is stored in memory (arrays in services), with no persistent database.

## Student Info
- **Name:** Natália Carvalho de Pinho Joaquim
- **Student number:** 219
- **Repository:** https://github.com/natipinho/M5Projeto

---

## Tech Stack
- Node.js
- Express
- JavaScript (ES Modules)

---

## Prerequisites
- Node.js 18+ (recommended)

---

## Installation

```bash
npm install
```

## Run the project

```bash
node src/app.js
```

Server available at:

```
http://localhost:3000
```

---

## Project Structure

```
src/
  app.js
  controllers/
    tagController.js
    taskController.js
    userController.js
  middlewares/
    checkUserExists.js
    loggerMiddleware.js
  routes/
    tagRoutes.js
    taskRoutes.js
    userRoutes.js
  services/
    commentService.js
    tagService.js
    taskService.js
    userService.js
```

---

## Base URL

```
http://localhost:3000
```

---

## Endpoints

### Users
- `GET /users`
  - Optional query params:
    - `sort=asc|desc` (sorts by name)
    - `search=text` (filters by name)
- `GET /users/stats`
- `POST /users`
- `PUT /users/:id`
- `PATCH /users/:id`
- `DELETE /users/:id`
  

### Tasks
- `GET /tasks`
  - Optional query params:
    - `sort=asc|desc` (sorts by title)
    - `search=text` (filters by title)
- `GET /tasks/stats`
- `POST /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`
- `POST /tasks/:id/tags`
- `GET /tasks/:id/comments`
- `POST /tasks/:id/comments`

---

### Tags
- `GET /tags`
- `POST /tags`
- `DELETE /tags/:id`
- `GET /tags/:id/tasks`

---

### Comments

- `GET /tasks/:id/comments`
  - Optional query params:
    - `sort=newest|oldest` (sorts by date)
- `POST /tasks/:id/comments`
- `PUT /tasks/comments/:id`

---

## Validations
- **Users:**
  - `name` required
  - `email` required and must contain `@`
  - `active` must be boolean when provided

- **Tasks:**
  - `title` required and must be longer than 5 characters
  - `done` must be boolean when provided

- **Task-Tags:**
  - `tagId` required in `POST /tasks/:id/tags`
  - Task and tag must exist
  - The same tag cannot be associated twice to the same task

- **Comments:**
  - `userId` and `content` required in `POST /tasks/:id/comments`
  - Task and user must exist

---

## Note
- A logger middleware runs on all routes, printing date/time, method and URL in the terminal.
