# Task Management System Kata (Frontend)

# Assignment

The goal of this assignment is to deliver a production-grade ready and functional application.
The application will consist of two separate applications, a backend and a frontend.

## Core Technology Stack Guidelines

You should use the following technologies:

- **Backend**: Kotlin
- **Frontend**: Next.js or React
- **API Protocol**: HTTP(REST)
- **Docker**: A `docker-compose.yml` file for quick setup

_Note on Persistence_: Data persistence for tasks can be managed using an in-memory
data structure or a database depending on your choice and effort required.

The backend and frontend will be two different projects in separate repositories,this is the **Frontend application**.

## Functional requirements

You are required to build a Personal Task Management Application that allows a user to
manage a simple to-do list.

**Task Management**

- **Creation**: The user must be able to create a new task.
- **Viewing**: The application must display all tasks.
- **Update**: The user needs a way to update the task's detail and status.
- **Filtering**: The user should be able to filter the displayed task list.

## Bonus features (nice-to-haves)

- **Authentication**: Implement a simple authentication mechanism to associate tasks
with a single user.
- **CI/CD Workflow**
- **API Routes in NextJS**

You can also incorporate any additional features you deem appropriate.

# Solution

The solution is a basic frontend project built with:

- **React** + **TypeScript**
- **Vite** as a build tool
- **Tailwind CSS**

Vite acts as a proxy to avoid CORS issues from the browser when running the application locally.
When running with Docker, Nginx is used instead to forward API calls to the backend.

The solution implements a simple type for a Task, defines the api async calls necessary, and then defines a series of basic components used to render tasks in the webpage. There is also a basic filter bar to filter the tasks.

It is possible to view, create, update and delete tasks.
When it comes to updating them, we can change the title and description, or set them as completed.

## Differences between actual production code

Obviously the biggest simplification that was done is the fact that there is no authentication, and the user that
owns the task is passed in the form itself manually. In a real production environment we would have authenticated users, and the `user` field inside the task would be populated automatically as well.

Task editing is also simplified: title and description are edited inline rather than through a dedicated modal or an edit page.

# Run the project

## Prerequisites

- Node.js 18+
- The backend running (see below for configuring the endpoint)

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the environment file and adjust if needed:
   ```bash
   cp .env.example .env
   ```
   By default `BACKEND_URL=http://localhost:8080`.

3. Start the dev server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## Within a Docker container

A `Dockerfile` and `docker-compose.yml` are provided to run the full stack of the services.
The `docker-compose.yml` runs both the frontend and the backend together and expects the backend
repository to be cloned at `../task-tracker-kata-be` relative to this project.

Run the entire stack with docker using the command:
```bash
docker compose up --build
```

The backend API will be available at `http://localhost:8080`.
The frontend website will be available at `http://localhost:5173`.

To stop everything:
```bash
docker compose down
```