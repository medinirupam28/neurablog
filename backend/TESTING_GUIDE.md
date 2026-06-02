# Backend Testing Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
Create or update `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://your_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

### 3. Seed Database (Optional)
```bash
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```

Server will start on `http://localhost:5000`

## Testing Endpoints

### Health Check
Test if the API is running:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 5.234,
  "environment": "development"
}
```

### API Root Information
```bash
curl http://localhost:5000/
```

Expected response:
```json
{
  "message": "NeuraBlog AI API",
  "version": "1.0.0",
  "endpoints": {
    "health": "/api/health",
    "auth": "/api/auth",
    "users": "/api/users",
    "posts": "/api/posts",
    "comments": "/api/comments"
  }
}
```

## Authentication Testing

### 1. Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "password123"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Test User",
    "email": "testuser@example.com",
    "bio": "",
    "avatar": "https://via.placeholder.com/150",
    "role": "user",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 3. Get Current User (Protected Route)
Save the token from login response, then:
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## User Management Testing

### Get All Users (Admin Only)
```bash
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

### Get Single User
```bash
curl -X GET http://localhost:5000/api/users/507f1f77bcf86cd799439011
```

### Get User Profile (Public)
```bash
curl -X GET http://localhost:5000/api/users/507f1f77bcf86cd799439011/profile
```

### Update User Profile
```bash
curl -X PUT http://localhost:5000/api/users/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "name": "Updated Name",
    "bio": "I am a blogger",
    "avatar": "https://example.com/avatar.jpg"
  }'
```

### Delete User Account
```bash
curl -X DELETE http://localhost:5000/api/users/507f1f77bcf86cd799439011 \
  -H "Authorization: Bearer USER_TOKEN"
```

## Post Management Testing

### Get All Posts (Paginated)
```bash
curl "http://localhost:5000/api/posts?page=1&limit=10"
```

With filters:
```bash
curl "http://localhost:5000/api/posts?page=1&limit=10&featured=true&tag=nodejs"
```

### Get Single Post
```bash
curl http://localhost:5000/api/posts/507f1f77bcf86cd799439012
```

### Get User's Posts
```bash
curl "http://localhost:5000/api/posts/user/507f1f77bcf86cd799439011?page=1&limit=10"
```

### Create New Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "title": "My Blog Post Title",
    "content": "This is the content of my blog post with substantial content.",
    "excerpt": "This is a short excerpt",
    "tags": ["nodejs", "javascript"],
    "featured": false
  }'
```

### Update Post
```bash
curl -X PUT http://localhost:5000/api/posts/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "title": "Updated Title",
    "content": "Updated content of the blog post"
  }'
```

### Like/Unlike Post
```bash
curl -X PUT http://localhost:5000/api/posts/507f1f77bcf86cd799439012/like \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "liked": true
  }'
```

### Delete Post
```bash
curl -X DELETE http://localhost:5000/api/posts/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer USER_TOKEN"
```

## Comment Management Testing

### Get Comments for Post
```bash
curl "http://localhost:5000/api/comments/post/507f1f77bcf86cd799439012?page=1&limit=10"
```

### Get Single Comment
```bash
curl http://localhost:5000/api/comments/507f1f77bcf86cd799439013
```

### Create Comment
```bash
curl -X POST http://localhost:5000/api/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "content": "Great post! Really helpful.",
    "postId": "507f1f77bcf86cd799439012"
  }'
```

### Update Comment
```bash
curl -X PUT http://localhost:5000/api/comments/507f1f77bcf86cd799439013 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "content": "Updated comment content"
  }'
```

### Like/Unlike Comment
```bash
curl -X PUT http://localhost:5000/api/comments/507f1f77bcf86cd799439013/like \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer USER_TOKEN" \
  -d '{
    "liked": true
  }'
```

### Delete Comment
```bash
curl -X DELETE http://localhost:5000/api/comments/507f1f77bcf86cd799439013 \
  -H "Authorization: Bearer USER_TOKEN"
```

## Validation Testing

### Test Registration Validation
Missing fields:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test"
  }'
```
Expected: 400 error - "Please provide all required fields"

Mismatched passwords:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "password": "pass"
  }'
```
Expected: 400 error - "Password must be at least 6 characters"

Invalid email:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "invalid-email",
    "password": "password123"
  }'
```
Expected: 400 error - "Please provide a valid email address"

### Test Post Validation
Short title:
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Hi",
    "content": "Valid content for the post"
  }'
```
Expected: 400 error - "Title must be at least 5 characters"

Short content:
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Valid Title",
    "content": "Short"
  }'
```
Expected: 400 error - "Content must be at least 10 characters"

## Error Testing

### Unauthorized Access (Missing Token)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "Test", "content": "Content"}'
```
Expected: 401 error - "Not authorized to access this route"

### Invalid Token
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer invalid_token"
```
Expected: 401 error - "Not authorized to access this route"

### Not Found
```bash
curl http://localhost:5000/api/posts/invalid_id
```
Expected: 404 error - "Post not found"

### Authorization Error (Not Post Author)
Update someone else's post:
```bash
curl -X PUT http://localhost:5000/api/posts/507f1f77bcf86cd799439012 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer DIFFERENT_USER_TOKEN" \
  -d '{"title": "Hacked"}'
```
Expected: 403 error - "Not authorized to update this post"

## Performance Testing

### Load Test (using Apache Bench)
```bash
ab -n 100 -c 10 http://localhost:5000/api/health
```

### Test Pagination
```bash
curl "http://localhost:5000/api/posts?page=1&limit=5"
curl "http://localhost:5000/api/posts?page=2&limit=5"
```

## Database Seeding

Test with seed data:
```bash
npm run seed
```

This creates:
- 4 users (including 1 admin)
- 6 sample posts
- 7 sample comments

Then test with:
```bash
curl http://localhost:5000/api/posts
```

## Stress Testing

### Test Multiple Requests
```bash
for i in {1..50}; do
  curl "http://localhost:5000/api/health" &
done
wait
```

## Debugging

### Check Logs
Monitor nodemon output in terminal:
```
[nodemon] restarting due to changes...
[nodemon] starting `node server.js`
Server is running on port 5000
Environment: development
MongoDB URI: mongodb://...
```

### Test MongoDB Connection
If server doesn't start, check:
1. MongoDB URI in `.env`
2. Network connectivity to MongoDB
3. Credentials are correct
4. IP is whitelisted in MongoDB Atlas

## Common Issues & Solutions

### Port 5000 Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### MongoDB Connection Error
- Verify `MONGODB_URI` in `.env`
- Check network connection
- Ensure IP whitelist in MongoDB Atlas

### JWT Token Error
- Token may be expired (valid for 7 days)
- Re-login to get new token
- Token format: `Bearer <token>`

### Validation Error
- Check all required fields
- Verify input meets length requirements
- Use valid email format

## Production Testing

Before deploying to production:
- [x] All endpoints tested
- [x] Error handling verified
- [x] Validation working
- [x] Authorization checks working
- [x] Database connection stable
- [x] Pagination working
- [x] Seeding works
- [x] Health check endpoint working

## Summary

The backend is fully functional and ready for:
✅ Development with `npm run dev`
✅ Production with `npm start`
✅ Database seeding with `npm run seed`

All endpoints have been implemented with proper validation, error handling, and authorization checks.
