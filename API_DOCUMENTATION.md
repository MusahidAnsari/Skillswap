# SkillSwap API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT authentication. Include the token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 📋 Table of Contents
1. [Authentication](#authentication-endpoints)
2. [Users](#user-endpoints)
3. [Skills](#skill-endpoints)
4. [Sessions](#session-endpoints)
5. [Chat](#chat-endpoints)
6. [Ratings](#rating-endpoints)
7. [AI](#ai-endpoints)
8. [Admin](#admin-endpoints)

---

## Authentication Endpoints

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "_id": "60d5ec49f1b2c72b8c8e4f1a",
  "name": "John Doe",
  "email": "john@example.com",
  "credits": 5,
  "rating": 0,
  "totalSessions": 0
}
```

---

### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "_id": "60d5ec49f1b2c72b8c8e4f1a",
  "name": "John Doe",
  "email": "john@example.com",
  "credits": 5,
  "rating": 4.5,
  "totalSessions": 10
}
```

---

### Get Current User Profile
```http
GET /api/auth/profile
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1a",
  "name": "John Doe",
  "email": "john@example.com",
  "bio": "Full-stack developer",
  "profileImage": "https://cloudinary.com/...",
  "credits": 5,
  "rating": 4.5,
  "totalRatings": 20,
  "totalSessions": 10,
  "skillsOffered": [...],
  "skillsWanted": [...],
  "achievements": [...]
}
```

---

## User Endpoints

### Get My Profile
```http
GET /api/users/me
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1a",
  "name": "John Doe",
  "email": "john@example.com",
  "bio": "Full-stack developer",
  "profileImage": "https://cloudinary.com/...",
  "credits": 5,
  "rating": 4.5,
  "skillsOffered": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4f1b",
      "title": "React Development",
      "category": "Web Development",
      "level": "Advanced"
    }
  ],
  "skillsWanted": []
}
```

---

### Update My Profile
```http
PUT /api/users/me
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "John Doe Updated",
  "bio": "Senior Full-stack Developer",
  "profileImage": "https://cloudinary.com/new-image.jpg"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

### Upload Profile Image
```http
POST /api/users/upload
```
**Headers:**
- `Authorization: Bearer <token>`
- `Content-Type: multipart/form-data`

**Request Body (FormData):**
```
image: <file>
```

**Response (200):**
```json
{
  "url": "https://cloudinary.com/uploaded-image.jpg"
}
```

---

### Get User by ID
```http
GET /api/users/:id
```

**Response (200):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1a",
  "name": "John Doe",
  "bio": "Full-stack developer",
  "profileImage": "https://cloudinary.com/...",
  "rating": 4.5,
  "totalSessions": 10,
  "skillsOffered": [...]
}
```

---

### Get Leaderboard
```http
GET /api/users/leaderboard/top
```

**Query Parameters:**
- `limit` (optional, default: 10)

**Response (200):**
```json
[
  {
    "_id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Doe",
    "profileImage": "https://cloudinary.com/...",
    "rating": 4.9,
    "totalSessions": 50,
    "credits": 100
  },
  ...
]
```

---

## Skill Endpoints

### Create Skill
```http
POST /api/skills
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "React Development",
  "category": "Web Development",
  "description": "Learn React from basics to advanced",
  "level": "Intermediate"
}
```

**Response (201):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1c",
  "title": "React Development",
  "category": "Web Development",
  "description": "Learn React from basics to advanced",
  "level": "Intermediate",
  "createdBy": "60d5ec49f1b2c72b8c8e4f1a",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Get All Skills
```http
GET /api/skills
```

**Query Parameters:**
- `search` (optional) - Search in title and description
- `category` (optional) - Filter by category
- `level` (optional) - Filter by level (Beginner, Intermediate, Advanced)
- `page` (optional, default: 1)
- `limit` (optional, default: 10)

**Example:**
```
GET /api/skills?category=Web Development&level=Intermediate&search=react
```

**Response (200):**
```json
{
  "skills": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4f1c",
      "title": "React Development",
      "category": "Web Development",
      "description": "Learn React from basics to advanced",
      "level": "Intermediate",
      "createdBy": {
        "_id": "60d5ec49f1b2c72b8c8e4f1a",
        "name": "John Doe",
        "profileImage": "https://cloudinary.com/...",
        "rating": 4.5
      },
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalSkills": 50
  }
}
```

---

### Get Skill by ID
```http
GET /api/skills/:id
```

**Response (200):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1c",
  "title": "React Development",
  "category": "Web Development",
  "description": "Learn React from basics to advanced",
  "level": "Intermediate",
  "createdBy": {
    "_id": "60d5ec49f1b2c72b8c8e4f1a",
    "name": "John Doe",
    "profileImage": "https://cloudinary.com/...",
    "rating": 4.5,
    "totalSessions": 10
  },
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Update Skill
```http
PUT /api/skills/:id
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "Advanced React Development",
  "description": "Master React with hooks and advanced patterns"
}
```

**Response (200):**
```json
{
  "message": "Skill updated successfully",
  "skill": { ... }
}
```

---

### Delete Skill
```http
DELETE /api/skills/:id
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Skill deleted successfully"
}
```

---

## Session Endpoints

### Create Session
```http
POST /api/sessions
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "skill": "60d5ec49f1b2c72b8c8e4f1c",
  "teacher": "60d5ec49f1b2c72b8c8e4f1a",
  "scheduledAt": "2024-01-20T14:00:00.000Z",
  "duration": 60,
  "credits": 5,
  "message": "I'd like to learn React hooks"
}
```

**Response (201):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1d",
  "skill": { ... },
  "teacher": { ... },
  "learner": { ... },
  "scheduledAt": "2024-01-20T14:00:00.000Z",
  "duration": 60,
  "credits": 5,
  "status": "pending",
  "message": "I'd like to learn React hooks",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Get All Sessions
```http
GET /api/sessions
```
**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` (optional) - Filter by status (pending, accepted, rejected, completed, cancelled)
- `role` (optional) - Filter by role (teacher, learner)

**Response (200):**
```json
[
  {
    "_id": "60d5ec49f1b2c72b8c8e4f1d",
    "skill": {
      "_id": "60d5ec49f1b2c72b8c8e4f1c",
      "title": "React Development"
    },
    "teacher": {
      "_id": "60d5ec49f1b2c72b8c8e4f1a",
      "name": "John Doe",
      "profileImage": "https://cloudinary.com/..."
    },
    "learner": {
      "_id": "60d5ec49f1b2c72b8c8e4f1b",
      "name": "Jane Smith",
      "profileImage": "https://cloudinary.com/..."
    },
    "scheduledAt": "2024-01-20T14:00:00.000Z",
    "duration": 60,
    "credits": 5,
    "status": "pending",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

### Get Session by ID
```http
GET /api/sessions/:id
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "_id": "60d5ec49f1b2c72b8c8e4f1d",
  "skill": { ... },
  "teacher": { ... },
  "learner": { ... },
  "scheduledAt": "2024-01-20T14:00:00.000Z",
  "duration": 60,
  "credits": 5,
  "status": "accepted",
  "message": "I'd like to learn React hooks",
  "rating": null,
  "feedback": null,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Accept Session
```http
PUT /api/sessions/:id/accept
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Session accepted successfully",
  "session": { ... }
}
```

---

### Reject Session
```http
PUT /api/sessions/:id/reject
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Session rejected successfully",
  "session": { ... }
}
```

---

### Cancel Session
```http
PUT /api/sessions/:id/cancel
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Session cancelled successfully",
  "session": { ... }
}
```

---

### Complete Session
```http
PUT /api/sessions/:id/complete
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "message": "Session completed successfully",
  "session": { ... }
}
```

---

### Rate Session
```http
PUT /api/sessions/:id/rate
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "rating": 5,
  "feedback": "Excellent teacher! Learned a lot."
}
```

**Response (200):**
```json
{
  "message": "Session rated successfully",
  "session": { ... }
}
```

---

## Chat Endpoints

### Get Chat History
```http
GET /api/chat/session/:sessionId
```
**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
[
  {
    "_id": "60d5ec49f1b2c72b8c8e4f1e",
    "session": "60d5ec49f1b2c72b8c8e4f1d",
    "sender": {
      "_id": "60d5ec49f1b2c72b8c8e4f1a",
      "name": "John Doe",
      "profileImage": "https://cloudinary.com/..."
    },
    "message": "Hello! Ready to start?",
    "createdAt": "2024-01-20T14:00:00.000Z"
  }
]
```

---

## Rating Endpoints

### Get User Reviews
```http
GET /api/ratings/user/:userId
```

**Response (200):**
```json
[
  {
    "_id": "60d5ec49f1b2c72b8c8e4f1f",
    "session": "60d5ec49f1b2c72b8c8e4f1d",
    "ratedBy": {
      "_id": "60d5ec49f1b2c72b8c8e4f1b",
      "name": "Jane Smith",
      "profileImage": "https://cloudinary.com/..."
    },
    "rating": 5,
    "feedback": "Excellent teacher!",
    "createdAt": "2024-01-20T15:30:00.000Z"
  }
]
```

---

## AI Endpoints

### Get AI Suggestions
```http
POST /api/ai/suggest
```
**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "type": "skill_description",
  "context": {
    "title": "React Development",
    "category": "Web Development"
  }
}
```

**Response (200):**
```json
{
  "suggestion": "Learn React from scratch including components, hooks, state management, and best practices..."
}
```

---

## Socket.IO Events

### Client → Server Events

#### Join Session
```javascript
socket.emit('join-session', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});
```

#### Send Message
```javascript
socket.emit('send-message', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  senderId: '60d5ec49f1b2c72b8c8e4f1a',
  message: 'Hello!'
});
```

#### Typing Indicator
```javascript
socket.emit('typing', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});

socket.emit('stop-typing', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});
```

#### WebRTC Signaling
```javascript
// Call User
socket.emit('call-user', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  offer: rtcOffer,
  callerId: '60d5ec49f1b2c72b8c8e4f1a'
});

// Answer Call
socket.emit('answer-call', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  answer: rtcAnswer,
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});

// ICE Candidate
socket.emit('ice-candidate', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  candidate: iceCandidate,
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});

// End Call
socket.emit('end-call', {
  sessionId: '60d5ec49f1b2c72b8c8e4f1d',
  userId: '60d5ec49f1b2c72b8c8e4f1a'
});
```

---

### Server → Client Events

#### Receive Message
```javascript
socket.on('receive-message', (message) => {
  console.log(message);
});
```

#### User Online/Offline
```javascript
socket.on('user-online', (userId) => {
  console.log(`User ${userId} is online`);
});

socket.on('user-offline', (userId) => {
  console.log(`User ${userId} is offline`);
});
```

#### Typing Indicators
```javascript
socket.on('user-typing', (userId) => {
  console.log(`User ${userId} is typing...`);
});

socket.on('user-stop-typing', (userId) => {
  console.log(`User ${userId} stopped typing`);
});
```

#### WebRTC Events
```javascript
socket.on('incoming-call', ({ offer, callerId }) => {
  // Handle incoming call
});

socket.on('call-accepted', ({ answer }) => {
  // Handle call acceptance
});

socket.on('receive-ice-candidate', ({ candidate }) => {
  // Handle ICE candidate
});

socket.on('call-ended', () => {
  // Handle call end
});
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error",
  "errors": [
    "Email is required",
    "Password must be at least 6 characters"
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, token failed"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error",
  "error": "Error details..."
}
```

---

## Rate Limiting

Authentication endpoints are rate-limited:
- **Register/Login**: 5 requests per 15 minutes per IP

---

## Notes

1. All timestamps are in ISO 8601 format (UTC)
2. File uploads limited to 10MB
3. JWT tokens expire after 30 days
4. WebSocket connections require authentication
5. All monetary values (credits) are integers

---

**For more information, see the main README.md and SETUP_GUIDE.md**
