# NeuraBlog AI - Backend API

A production-ready Node.js + Express.js backend API for NeuraBlog AI, featuring user authentication, blog post management, and comments functionality.

## 🚀 Features

- **User Authentication**
  - User registration with validation
  - User login with JWT token generation
  - JWT-based protected routes
  - Password hashing with bcryptjs

- **User Management**
  - User profiles with bio and avatar
  - User listing (Admin only)
  - Profile updates
  - User deletion

- **Blog CRUD Operations**
  - Create, read, update, delete blog posts
  - Post pagination and filtering
  - Featured posts
  - Tag-based filtering
  - View count tracking
  - Like/Unlike functionality

- **Comments**
  - Create, read, update, delete comments
  - Comment pagination
  - Comment editing with edit indicator
  - Like/Unlike comments

- **Security & Validation**
  - JWT authentication
  - Input validation middleware
  - Role-based authorization
  - Error handling middleware
  - CORS enabled

- **API Features**
  - RESTful API design
  - Health check endpoint
  - Error handling
  - Request validation
  - MongoDB indexing for performance

## 📋 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** validator
- **Development:** nodemon

## 📂 Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── userController.js     # User management logic
│   ├── postController.js     # Post CRUD logic
│   └── commentController.js  # Comment CRUD logic
├── models/
│   ├── User.js               # User schema and methods
│   ├── Post.js               # Post schema
│   └── Comment.js            # Comment schema
├── routes/
│   ├── auth.js               # Authentication routes
│   ├── users.js              # User routes
│   ├── posts.js              # Post routes
│   └── comments.js           # Comment routes
├── middleware/
│   ├── auth.js               # JWT authentication & authorization
│   └── validation.js         # Input validation
├── utils/
│   └── errorHandler.js       # Error handling utilities
├── seeds/
│   └── seedData.js           # Database seeding
├── .env.example              # Example environment variables
├── .gitignore                # Git ignore file
├── package.json              # Project dependencies
├── server.js                 # Main server file
└── README.md                 # This file
```

## 🔧 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository or navigate to the backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `.env` and set:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/neurablog
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   NODE_ENV=development
   ```

   For MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/neurablog
   ```

5. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
- Uses nodemon for auto-reload
- Runs on http://localhost:5000 (or PORT from .env)

### Production Mode
```bash
npm start
```
- Standard Node.js execution
- Recommended for production deployments

## 📡 API Endpoints

### Health Check
- `GET /api/health` - API health status

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/:id/profile` - Get public user profile
- `PUT /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Delete user (Protected)

### Posts
- `GET /api/posts` - Get all posts (with pagination, filtering)
- `GET /api/posts/:id` - Get single post
- `GET /api/posts/user/:userId` - Get user's posts
- `POST /api/posts` - Create post (Protected)
- `PUT /api/posts/:id` - Update post (Protected)
- `DELETE /api/posts/:id` - Delete post (Protected)
- `PUT /api/posts/:id/like` - Like/Unlike post (Protected)

### Comments
- `GET /api/comments/post/:postId` - Get comments for a post
- `GET /api/comments/:id` - Get single comment
- `POST /api/comments` - Create comment (Protected)
- `PUT /api/comments/:id` - Update comment (Protected)
- `DELETE /api/comments/:id` - Delete comment (Protected)
- `PUT /api/comments/:id/like` - Like/Unlike comment (Protected)

## 🔐 Authentication

### JWT Token
Obtain a token by logging in:
```bash
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Using the Token
Include the token in request headers:
```
Authorization: Bearer <your_token_here>
```

## 📊 Database Models

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required),
  bio: String,
  avatar: String,
  role: String (enum: ['user', 'admin']),
  isActive: Boolean,
  timestamps: true
}
```

### Post Schema
```javascript
{
  title: String (required),
  content: String (required),
  excerpt: String,
  author: ObjectId (User),
  tags: [String],
  featured: Boolean,
  published: Boolean,
  viewCount: Number,
  likes: Number,
  timestamps: true
}
```

### Comment Schema
```javascript
{
  content: String (required),
  author: ObjectId (User),
  post: ObjectId (Post),
  likes: Number,
  isEdited: Boolean,
  timestamps: true
}
```

## 🌱 Seed Data

The database includes pre-populated data:
- 4 Users (3 regular, 1 admin)
- 6 Blog Posts
- 7 Comments

Run seeding with:
```bash
npm run seed
```

### Test Credentials
- **Regular User:** john@example.com / password123
- **Admin User:** admin@example.com / password123

## ✅ Input Validation

- **Email:** Valid email format required
- **Password:** Minimum 6 characters
- **Names:** 2-50 characters
- **Post Title:** 5-200 characters
- **Post Content:** Minimum 10 characters
- **Comments:** 1-1000 characters
- **Bio:** Maximum 500 characters

## 🛡️ Security Features

- Password hashing with bcryptjs (salt rounds: 10)
- JWT token validation
- Role-based access control
- Input validation and sanitization
- CORS protection
- MongoDB injection prevention via Mongoose
- Error handling without exposing sensitive data

## 🚨 Error Handling

The API returns consistent error responses:
```javascript
{
  success: false,
  message: "Error description"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## 📈 Performance Optimization

- MongoDB indexing on frequently queried fields
- Pagination support for large datasets
- Field selection to reduce data transfer
- Query optimization in controllers

## 🔄 Future Enhancements

- Email verification
- Password reset functionality
- Social login integration
- Rate limiting
- File upload for avatars and images
- Search functionality
- Follow/Unfollow users
- Bookmark posts
- Analytics and statistics

## 📝 License

This project is part of NeuraBlog AI.

## 🤝 Contributing

Contributions are welcome! Please follow the existing code structure and patterns.

## 📞 Support

For issues or questions, please contact the development team or create an issue in the repository.

---

**Ready to run:** Make sure MongoDB is running and configured in your `.env` file, then run `npm run dev` to start the development server!
