# Story Adventure API Documentation

## Base URL
- Development: `http://localhost:5000/api`
- Production: `https://api.storyadventure.com/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "displayName": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-id",
      "email": "user@example.com",
      "displayName": "John Doe"
    },
    "token": "jwt-token",
    "refreshToken": "refresh-token"
  }
}
```

#### Login
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:** Same as Register

### Stories

#### Get All Stories
```http
GET /api/stories
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "story-id",
      "title": "My Adventure",
      "status": "in_progress",
      "createdAt": "2025-11-19T00:00:00Z"
    }
  ]
}
```

#### Create Story
```http
POST /api/stories
```

**Request Body:**
```json
{
  "genre": "fantasy",
  "theme": "Epic quest",
  "heroName": "Aragorn",
  "difficulty": "medium",
  "storyLength": "medium"
}
```

#### Continue Story
```http
POST /api/stories/{id}/continue
```

**Request Body:**
```json
{
  "choiceId": "choice-id"
}
```

## Error Responses

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": []
  }
}
```
