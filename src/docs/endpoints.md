# API Endpoints Documentation

## Authentication

### POST /api/auth/login
- **Description:** Authenticate a user and return a JWT.
- **Request Body:**
  - `email`: string
  - `password`: string
- **Responses:**
  - `200`: Returns a JWT token.
  - `401`: Unauthorized. Invalid credentials.

### POST /api/auth/register
- **Description:** Register a new user.
- **Request Body:**
  - `name`: string
  - `email`: string
  - `password`: string
- **Responses:**
  - `201`: User successfully registered.
  - `400`: Bad request. Missing or invalid parameters.

## User Profile

### GET /api/user/profile
- **Description:** Retrieve the profile of the authenticated user.
- **Responses:**
  - `200`: Returns user profile data.
  - `403`: Forbidden. Not authenticated.

### PUT /api/user/profile
- **Description:** Update user profile settings.
- **Request Body:**
  - `profileSettings`: object
- **Responses:**
  - `200`: Profile updated successfully.
  - `400`: Bad request. Invalid data.

## Video Management

### GET /api/videos
- **Description:** Retrieve a list of videos.
- **Responses:**
  - `200`: Returns an array of video objects.

### POST /api/videos
- **Description:** Upload a new video.
- **Request Body:**
  - `title`: string
  - `url`: string
- **Responses:**
  - `201`: Video uploaded successfully.
  - `400`: Bad request.

### DELETE /api/videos/:id
- **Description:** Delete a video by ID.
- **Responses:**
  - `200`: Video deleted successfully.
  - `404`: Video not found.

## Task Management

### GET /api/tasks
- **Description:** Retrieve a list of tasks.
- **Responses:**
  - `200`: Returns an array of task objects.

### POST /api/tasks
- **Description:** Create a new task.
- **Request Body:**
  - `title`: string
  - `description`: string
- **Responses:**
  - `201`: Task created successfully.
  - `400`: Bad request.

### PUT /api/tasks/:id
- **Description:** Update a task by ID.
- **Request Body:**
  - `title`: string
  - `description`: string
- **Responses:**
  - `200`: Task updated successfully.
  - `404`: Task not found.

### DELETE /api/tasks/:id
- **Description:** Delete a task by ID.
- **Responses:**
  - `200`: Task deleted successfully.
  - `404`: Task not found.

## Additional endpoints will be documented similarly.