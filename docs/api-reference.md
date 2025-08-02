## API Reference

### Authentication

#### POST /api/auth/login
- Description: Authenticate a user and provide a JWT token
- Request Body:
  - email: string
  - password: string
- Response: 200 OK with JWT token

#### POST /api/auth/register
- Description: Register a new user
- Request Body:
  - name: string
  - email: string
  - password: string
- Response: 201 Created

### User Profile

#### GET /api/user/profile
- Description: Retrieve user profile
- Response: 200 OK with user profile data