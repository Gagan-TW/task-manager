# Task Manager API

A clean, modular task management API built with Node.js and Express. This project demonstrates a professional server-side architecture with separation of concerns, middleware patterns, and environment-based configuration.

## Why this project matters

This Task Manager API is designed to show how to build a maintainable backend service using common Node.js best practices. It highlights:

- **Express routing and REST API design** for clear and scalable endpoint structure.
- **Controller-Service separation** to keep business logic isolated and easy to test.
- **Custom middleware** for logging and centralized error handling.
- **Environment configuration** using `dotenv` for deployment-ready flexibility.

## Technology Stack

- `Node.js` – runtime for building scalable JavaScript servers.
- `Express` – lightweight web framework for HTTP routing and middleware.
- `dotenv` – configuration management for environment variables.

## Architecture and Concepts

### Modular structure

The codebase is organized into focused layers:

- `app.js` – application bootstrap, middleware registration, and entry point.
- `routes/` – declarative route definitions that connect HTTP endpoints to controllers.
- `controllers/` – request handlers that validate input, delegate work, and send responses.
- `services/` – business logic layer, managing the task data lifecycle.
- `middleware/` – reusable request logging and error handling logic.
- `config/` – centralized environment and runtime settings.

### Separation of concerns

This project uses the classic Controller-Service pattern:

- Controllers manage HTTP requests and responses.
- Services handle the actual operations on task data.

This makes the application easier to extend, improve, and unit test over time.

### Error handling and developer experience

A global error handler consolidates error responses and status codes across all routes. This means predictable output for both success and failure cases.

A simple request logger middleware tracks incoming requests with timestamps, which is useful for debugging and production monitoring.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/tasks` | Retrieve all tasks |
| `GET` | `/tasks/:id` | Retrieve a single task by ID |
| `POST` | `/tasks` | Create a new task with `title` |
| `PUT` | `/tasks/:id` | Update the title of an existing task |
| `DELETE` | `/tasks/:id` | Delete a task by ID |

## Key features

- In-memory task storage with a simple ID generation strategy.
- Validation inside controllers to ensure required fields are present.
- HTTP response codes for success and error states.
- Configurable port and environment mode using `process.env`.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open or test the API at:

```bash
http://localhost:3000/
```

## Strengths of the project:

This project showcases:

- Practical knowledge of modern Node.js backend development.
- Awareness of maintainable architecture, clean code separation, and middleware design.
- Ability to build a RESTful service with error handling and environment awareness.

---

Ready for expansion into a full production API with database integration, authentication, and tests.
