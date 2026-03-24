# M5 - Project

# Task Manager API

A REST API built with Node.js + Express to manage users, tasks, tags and comments.
All data is persisted in a MySQL database.

## Student Info
- **Name:** Natália Carvalho de Pinho Joaquim
- **Student number:** 219
- **Repository:** https://github.com/natipinho/M5Projeto

---

## Tech Stack
- Node.js
- Express
- JavaScript (ES Modules)
- MySQL + mysql2

---

## Prerequisites
- Node.js 18+ (recommended)
- MySQL 8+

---

## Installation

```bash
npm install
```

## Database Setup

1. Open MySQL Workbench
2. Run the file `database/schema.sql` to create the database, tables and seed data

## Environment Variables

Create a `.env` file in the root of the project:

```
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=api_project
PORT=3000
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
  db.js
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
database/
  schema.sql
```

---

## Base URL

```
http://localhost:3000
```

---

## Endpoints

### Users
- `GET /users` — list all users
  - Optional query params:
    - `sort=asc|desc` (sorts by name)
    - `search=text` (filters by name)
- `GET /users/stats` — returns total, active and active percentage
- `GET /users/:id/tasks` — returns all tasks assigned to a user
- `POST /users` — creates a new user
- `PUT /users/:id` — updates all fields (name, email, active required)
- `PATCH /users/:id` — updates only the provided fields
- `DELETE /users/:id` — deletes a user

### Tasks
- `GET /tasks` — list all tasks
  - Optional query params:
    - `sort=asc|desc` (sorts by title)
    - `search=text` (filters by title)
- `GET /tasks/stats` — returns total, pending and done counts
- `GET /tasks/task-tags` — returns all task-tag associations
- `POST /tasks` — creates a new task
- `PUT /tasks/:id` — updates a task
- `PATCH /tasks/:id` — partially updates a task
- `DELETE /tasks/:id` — deletes a task
- `POST /tasks/:id/tags` — associates a tag to a task
- `GET /tasks/:id/comments` — lists comments of a task
  - Optional query params:
    - `sort=newest|oldest` (sorts by date)
- `POST /tasks/:id/comments` — creates a comment on a task
- `PUT /tasks/:id/comments/:commentId` — updates a comment
- `DELETE /tasks/:id/comments/:commentId` — deletes a comment

### Tags
- `GET /tags` — list all tags
- `POST /tags` — creates a new tag
- `DELETE /tags/:id` — deletes a tag and removes all its task associations
- `GET /tags/:id/tasks` — lists all tasks associated with a tag

---

## Validations

- **Users:**
  - `name` required
  - `email` required and must contain `@`
  - `active` must be boolean when provided
  - `PUT` requires all fields (name, email, active)
  - `PATCH` only validates fields that are provided

- **Tasks:**
  - `title` required and must be longer than 5 characters

- **Task-Tags:**
  - `tagId` required in `POST /tasks/:id/tags`
  - Task and tag must exist
  - The same tag cannot be associated twice to the same task

- **Comments:**
  - `userId` and `content` required in `POST /tasks/:id/comments`

---

## Database

The database schema includes 5 tables: `users`, `tasks`, `tags`, `task_tags` and `comments`.

Key design decisions:
- `tasks.user_id` references `users(id)` with `ON DELETE SET NULL` — tasks survive if a user is deleted
- `task_tags` has a `UNIQUE` constraint on `(task_id, tag_id)` to prevent duplicate associations
- `comments` and `task_tags` use `ON DELETE CASCADE` — they are deleted when the parent task or tag is deleted
- `tags.name` has a `UNIQUE` constraint to prevent duplicate tag names
- All IDs are generated automatically by the database via `AUTO_INCREMENT`

---

## Architecture Notes

- **Services** are responsible for all SQL queries and business logic
- **Controllers** are responsible only for handling HTTP requests and returning JSON responses
- Validation of request data is handled in controllers before reaching the service layer
- `PUT /users/:id` and `PATCH /users/:id` have separate controllers to enforce different validation rules
- `checkUserExists` middleware validates user existence before `PUT`, `PATCH` and `DELETE` on `/users/:id`
- Error handling follows HTTP standards: `400` for bad requests, `404` for not found, `500` for server errors
- The `updateUsers` service uses dynamic field building to support partial updates safely

---

## Notes

- A logger middleware runs on all routes, printing date/time, method and URL in the terminal
- `dotenv` is used to keep database credentials out of the codebase — never commit your `.env` file