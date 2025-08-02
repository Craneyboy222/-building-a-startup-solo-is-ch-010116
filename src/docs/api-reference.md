# API Reference

## Authentication

### POST /api/auth/login
- **Parameters:**
  - `email`: string (required)
  - `password`: string (required)
- **Description:** Authenticates the user and provides a JWT token.
- **Error Handling:**
  - Returns `401 Unauthorized` for invalid credentials.

### POST /api/auth/register
- **Parameters:**
  - `name`: string (required)
  - `email`: string (required)
  - `password`: string (required)
- **Description:** Registers a new user.
- **Error Handling:**
  - Returns `400 Bad Request` for missing fields or invalid input.

## User Profile

### GET /api/user/profile
- **Description:** Retrieves the authenticated user's profile.
- **Error Handling:**
  - Returns `403 Forbidden` if the user is not authenticated.

### PUT /api/user/profile
- **Parameters:**
  - `profileSettings`: object (required)
- **Description:** Updates the user's profile settings.
- **Error Handling:**
  - Returns `400 Bad Request` for invalid input.

## Video Management

### GET /api/videos
- **Description:** Retrieves a list of videos for the user.

### POST /api/videos
- **Parameters:**
  - `title`: string (required)
  - `url`: string (required)
- **Description:** Uploads a new video.
- **Error Handling:**
  - Returns `400 Bad Request` for missing fields.

### DELETE /api/videos/:id
- **Description:** Deletes a video by ID.
- **Error Handling:**
  - Returns `404 Not Found` if the video ID does not exist.

## Task Management

### GET /api/tasks
- **Description:** Retrieves a list of tasks for the user.

### POST /api/tasks
- **Parameters:**
  - `title`: string (required)
  - `description`: string (optional)
- **Description:** Creates a new task.
- **Error Handling:**
  - Returns `400 Bad Request` for missing fields.

### PUT /api/tasks/:id
- **Parameters:**
  - `title`: string (required)
  - `description`: string (optional)
- **Description:** Updates a task by ID.
- **Error Handling:**
  - Returns `404 Not Found` if the task ID does not exist.

### DELETE /api/tasks/:id
- **Description:** Deletes a task by ID.
- **Error Handling:**
  - Returns `404 Not Found` if the task ID does not exist.

## Additional API endpoints can be referenced similarly.