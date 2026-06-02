# NeuraBlog AI - Backend Documentation

## Project Overview
NeuraBlog AI is a production-ready RESTful API backend built with Node.js, Express.js, MongoDB, and JWT authentication.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs
- **Validation**: validator.js
- **Environment Management**: dotenv
- **CORS**: Enabled for frontend integration
- **Error Handling**: express-async-errors

## Features Implemented

### ✅ Authentication & Authorization
- User registration with validation
- User login with JWT token generation
- Protected routes with JWT middleware
- Role-based authorization (admin/user)
- Token expiration (7 days)
- Password hashing with bcryptjs

### ✅ User Management
- User registration
- User login
- Get all users (admin only)
- Get user profile (public)
- Update user profile (private)
- Delete user account (private)
- User roles and permissions

### ✅ Blog CRUD Operations
- Create posts (authenticated users)
- Read all posts (public)
- Read single post with view count increment
- Update posts (author or admin only)
- Delete posts (author or admin only)
- Get user's posts (public)
- Like/Unlike posts

### ✅ Comment System
- Create comments on posts (authenticated users)
- Read all comments for a post (public)
- Read single comment (public)
- Update comments (author or admin only)
- Delete comments (author or admin only)
- Like/Unlike comments

### ✅ Data Validation
- Email validation
- Password requirements (minimum 6 characters)
- Title validation (5-200 characters)
- Content validation (10+ characters)
- Comment validation (1-1000 characters)
- User input sanitization

### ✅ Error Handling
- Centralized error middleware
- MongoDB validation errors
- JWT errors (invalid/expired tokens)
- Duplicate key errors
- 404 and 500 error handling

### ✅ Additional Features
- Health check endpoint (`/api/health`)
- API root endpoint with documentation
- Request pagination support
- Featured posts filtering
- Tags support for posts
- View count tracking
- Timestamps on all data

## API Endpoints

### Authentication Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### User Routes
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID
- `GET /api/users/:id/profile` - Get user profile (public)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (protected)

### Post Routes
- `GET /api/posts` - Get all posts (paginated, filterable)
- `GET /api/posts/:id` - Get single post
- `GET /api/posts/user/:userId` - Get user's posts
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `PUT /api/posts/:id/like` - Like/Unlike post (protected)

### Comment Routes
- `GET /api/comments/post/:postId` - Get comments for post
- `GET /api/comments/:id` - Get single comment
- `POST /api/comments` - Create comment (protected)
- `PUT /api/comments/:id` - Update comment (protected)
- `DELETE /api/comments/:id` - Delete comment (protected)
- `PUT /api/comments/:id/like` - Like/Unlike comment (protected)

### Health Check
- `GET /api/health` - API health status
- `GET /` - API root information

## Database Models

### User Model
```
- name (required, 2-50 chars)
- email (required, unique, validated)
- password (required, hashed, 6+ chars)
- bio (optional, 0-500 chars)
- avatar (optional, default placeholder)
- role (user/admin, default: user)
- isActive (boolean, default: true)
- timestamps (createdAt, updatedAt)
```

### Post Model
```
- title (required, 5-200 chars)
- content (required, 10+ chars)
- excerpt (optional, 0-300 chars)
- author (required, reference to User)
- tags (array of strings)
- featured (boolean, default: false)
- published (boolean, default: true)
- viewCount (number, default: 0)
- likes (number, default: 0)
- timestamps (createdAt, updatedAt)
- indexes: author, tags, published
```

### Comment Model
```
- content (required, 1-1000 chars)
- author (required, reference to User)
- post (required, reference to Post)
- likes (number, default: 0)
- isEdited (boolean, default: false)
- timestamps (createdAt, updatedAt)
- indexes: post, author
```

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.example` to `.env`
   - Update with your MongoDB URI and JWT secret
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```

3. **Seed Database (Optional)**
   ```bash
   npm run seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Start Production Server**
   ```bash
   npm start
   ```

## Scripts

- `npm run dev` - Start with nodemon (development)
- `npm start` - Start production server
- `npm run seed` - Populate database with sample data

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| NODE_ENV | development | Environment mode |
| MONGODB_URI | localhost:27017/neurablog | MongoDB connection URI |
| JWT_SECRET | required | Secret key for JWT signing |

## Middleware

### Authentication Middleware (`protect`)
- Validates JWT token from Authorization header
- Attaches user data to request object
- Prevents unauthorized access

### Authorization Middleware (`authorize`)
- Checks user role against allowed roles
- Returns 403 Forbidden if unauthorized

### Validation Middleware
- Validates user input on routes
- Returns 400 Bad Request with error details

### Error Middleware
- Centralized error handling
- Handles MongoDB errors
- Handles JWT errors
- Custom error formatting

## Error Response Format

```json
{
  "success": false,
  "message": "Error description"
}
```

## Success Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Pagination

Supported on list endpoints with query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

Response includes:
- `count` - Items in current page
- `total` - Total items
- `page` - Current page
- `pages` - Total pages

## Authentication

### Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Using Token
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your_token>"
```

## Seed Data

The database includes 4 sample users, 6 sample posts, and 7 sample comments:

**Users:**
- John Doe (user@example.com)
- Jane Smith (jane@example.com)
- Admin User (admin@example.com)
- Bob Wilson (bob@example.com)

**Default Password for all users:** `password123`

## Folder Structure

```
backend/
├── config/
│   └── db.js (MongoDB connection)
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── postController.js
│   └── commentController.js
├── middleware/
│   ├── auth.js (JWT middleware)
│   └── validation.js (Input validation)
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── posts.js
│   └── comments.js
├── seeds/
│   └── seedData.js
├── utils/
│   └── errorHandler.js
├── server.js (Main entry point)
├── package.json
├── .env (Environment variables)
└── .env.example (Example environment file)
```

## Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Use strong `JWT_SECRET`
3. Configure MongoDB connection string
4. Enable CORS for frontend domain
5. Set up proper error logging
6. Use environment-specific settings

### Running in Production
```bash
npm start
```

## Development

### Code Standards
- Async/await for asynchronous operations
- Centralized error handling
- Input validation on all routes
- Comments for complex logic
- Descriptive variable names

### Best Practices
- Use environment variables for configuration
- Validate and sanitize all inputs
- Hash passwords with bcryptjs
- Use JWT for stateless authentication
- Implement proper authorization checks
- Use indexes on frequently queried fields

## Testing the API

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Create Post
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "My First Post",
    "content": "This is my first blog post content..."
  }'
```

## Troubleshooting

### MongoDB Connection Error
- Verify MongoDB URI in `.env`
- Check network connectivity
- Ensure IP whitelist in MongoDB Atlas

### JWT Token Errors
- Token may be expired (valid for 7 days)
- Re-login to get new token
- Check token format: "Bearer <token>"

### Validation Errors
- Check all required fields are provided
- Verify input meets length requirements
- Use valid email format

## Support & Documentation

For API documentation, use:
- `GET /` - View API endpoints
- `GET /api/health` - Check API status

## License

ISC

## Version

1.0.0
