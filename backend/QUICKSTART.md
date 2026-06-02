# NeuraBlog Backend - Quick Start Guide

## ✅ Installation Complete

The backend has been fully set up with all necessary files, controllers, models, routes, and middleware.

## 📋 What's Included

### Core Files
- ✅ `server.js` - Main Express server with all configurations
- ✅ `.env` - Environment configuration (already created)
- ✅ `package.json` - Dependencies and scripts
- ✅ `node_modules/` - All dependencies installed

### Database Layer
- ✅ `config/db.js` - MongoDB connection
- ✅ `models/User.js` - User schema with password hashing
- ✅ `models/Post.js` - Blog post schema
- ✅ `models/Comment.js` - Comment schema

### Controllers (Business Logic)
- ✅ `controllers/authController.js` - Register, login, get current user
- ✅ `controllers/userController.js` - User CRUD operations
- ✅ `controllers/postController.js` - Post CRUD, likes, filtering
- ✅ `controllers/commentController.js` - Comment CRUD, likes

### Routes (API Endpoints)
- ✅ `routes/auth.js` - Authentication endpoints
- ✅ `routes/users.js` - User management endpoints
- ✅ `routes/posts.js` - Blog post endpoints
- ✅ `routes/comments.js` - Comment endpoints

### Middleware
- ✅ `middleware/auth.js` - JWT authentication & role-based authorization
- ✅ `middleware/validation.js` - Input validation for all operations

### Utilities
- ✅ `utils/errorHandler.js` - Error handling and custom error class

### Database Seeding
- ✅ `seeds/seedData.js` - Pre-populated sample data

## 🚀 Getting Started

### Step 1: Install MongoDB
Choose one:

**Option A: Local MongoDB**
- Download: https://www.mongodb.com/try/download/community
- Install and start the MongoDB service
- Default: `mongodb://localhost:27017/neurablog`

**Option B: MongoDB Atlas (Cloud)**
- Create account: https://www.mongodb.com/cloud/atlas
- Create a cluster and get connection string
- Update `.env`: `MONGODB_URI=mongodb+srv://username:password@...`

### Step 2: Verify Configuration
Check `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/neurablog
JWT_SECRET=neurablog_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### Step 3: Run Development Server
```bash
npm run dev
```
Server starts at: `http://localhost:5000`

### Step 4: Test Health Check
```bash
curl http://localhost:5000/api/health
```

### Step 5: Seed Database (Optional)
```bash
npm run seed
```
This creates 4 users, 6 posts, and 7 comments.

## 📡 API Testing

Use Postman or cURL to test endpoints:

### Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Login User
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

### Get Health Status
```bash
GET http://localhost:5000/api/health
```

### Get All Posts
```bash
GET http://localhost:5000/api/posts
```

### Create Post (Protected)
```bash
POST http://localhost:5000/api/posts
Content-Type: application/json
Authorization: Bearer <your_token>

{
  "title": "My First Post",
  "content": "This is my first blog post content",
  "tags": ["nodejs", "express"]
}
```

## 🔑 Authentication Flow

1. User registers or logs in
2. Receives JWT token
3. Includes token in `Authorization: Bearer <token>` header
4. Protected routes validate token
5. Access granted/denied based on authentication and role

## 🎯 Features Implemented

### User Management
- ✅ Registration with validation
- ✅ Login with JWT
- ✅ Profile management
- ✅ User deletion
- ✅ Role-based access (user/admin)

### Blog Posts
- ✅ Create, read, update, delete
- ✅ Pagination
- ✅ Featured posts
- ✅ Tag filtering
- ✅ View counting
- ✅ Like/Unlike functionality

### Comments
- ✅ Create, read, update, delete
- ✅ Pagination
- ✅ Edit tracking
- ✅ Like/Unlike functionality

### Security
- ✅ Password hashing (bcryptjs)
- ✅ JWT authentication
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled

## 📊 Database Seed Data

**Users:**
- john@example.com (password123)
- jane@example.com (password123)
- admin@example.com (password123) - Admin role
- bob@example.com (password123)

**Sample Data:**
- 6 blog posts with tags
- 7 comments on posts

## 🛠️ Available Scripts

```bash
# Development with auto-reload
npm run dev

# Production run
npm start

# Seed database
npm run seed
```

## 📁 API Endpoints Summary

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | No | Register user |
| POST | /api/auth/login | No | Login user |
| GET | /api/auth/me | Yes | Get current user |
| GET | /api/users | Yes/Admin | Get all users |
| GET | /api/users/:id | No | Get user |
| PUT | /api/users/:id | Yes | Update user |
| DELETE | /api/users/:id | Yes | Delete user |
| GET | /api/posts | No | Get posts |
| POST | /api/posts | Yes | Create post |
| PUT | /api/posts/:id | Yes | Update post |
| DELETE | /api/posts/:id | Yes | Delete post |
| PUT | /api/posts/:id/like | Yes | Like post |
| GET | /api/comments/post/:postId | No | Get comments |
| POST | /api/comments | Yes | Create comment |
| PUT | /api/comments/:id | Yes | Update comment |
| DELETE | /api/comments/:id | Yes | Delete comment |

## ⚠️ Important Notes

1. **MongoDB Must Be Running**: The server will fail to connect if MongoDB isn't accessible
2. **JWT Secret**: Change `JWT_SECRET` in `.env` for production
3. **Environment Variables**: Create `.env` with your actual configuration
4. **CORS**: Currently allows all origins - configure for production
5. **Error Handling**: All errors return JSON with consistent format

## 🔍 Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB service is running
- Check connection string in `.env`
- Verify database name matches

**Port Already in Use:**
- Change PORT in `.env`
- Or kill process using the port

**Token Issues:**
- Ensure token is sent in `Authorization` header
- Format: `Authorization: Bearer <token>`

## 📚 Documentation

Full API documentation available in `README.md`

## 🎉 Ready to Go!

Your NeuraBlog backend is completely set up and ready for development and deployment!

Run `npm run dev` to start the server.
