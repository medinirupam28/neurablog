require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const connectDB = require('../config/db');

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Comment.deleteMany({});

    console.log('Cleared existing data');

    // Create users
    const users = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        bio: 'Tech enthusiast and blogger',
        avatar: 'https://via.placeholder.com/150?text=John',
        role: 'user',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        bio: 'AI and machine learning expert',
        avatar: 'https://via.placeholder.com/150?text=Jane',
        role: 'user',
      },
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        bio: 'Blog administrator',
        avatar: 'https://via.placeholder.com/150?text=Admin',
        role: 'admin',
      },
      {
        name: 'Bob Wilson',
        email: 'bob@example.com',
        password: 'password123',
        bio: 'Software developer',
        avatar: 'https://via.placeholder.com/150?text=Bob',
        role: 'user',
      },
    ]);

    console.log('Created 4 users');

    // Create posts
    const posts = await Post.insertMany([
      {
        title: 'Getting Started with Node.js',
        content:
          'Node.js is a powerful JavaScript runtime built on top of Chrome\'s V8 JavaScript engine. It allows developers to use JavaScript for server-side programming. In this comprehensive guide, we\'ll explore the basics of Node.js and build a simple server.',
        excerpt:
          'Learn the fundamentals of Node.js and build your first server application.',
        author: users[0]._id,
        tags: ['nodejs', 'javascript', 'backend'],
        featured: true,
        published: true,
        likes: 45,
      },
      {
        title: 'Understanding Async/Await in JavaScript',
        content:
          'Async/await is syntactic sugar over Promises that makes asynchronous code look more like synchronous code. This tutorial will teach you how to use async/await to write cleaner and more maintainable JavaScript code.',
        excerpt: 'Master async/await for writing cleaner asynchronous code.',
        author: users[1]._id,
        tags: ['javascript', 'async', 'promises'],
        featured: true,
        published: true,
        likes: 67,
      },
      {
        title: 'MongoDB Best Practices',
        content:
          'MongoDB is a popular NoSQL database that stores data in flexible, JSON-like documents. This guide covers best practices for designing MongoDB schemas, indexing strategies, and optimization techniques.',
        excerpt:
          'Learn MongoDB best practices for optimal database performance.',
        author: users[0]._id,
        tags: ['mongodb', 'database', 'nosql'],
        featured: false,
        published: true,
        likes: 32,
      },
      {
        title: 'Introduction to Express.js',
        content:
          'Express.js is a minimal and flexible Node.js web application framework that provides robust features for web and mobile applications. Learn how to build RESTful APIs with Express.',
        excerpt:
          'Build robust web applications with Express.js framework.',
        author: users[2]._id,
        tags: ['expressjs', 'backend', 'nodejs'],
        featured: false,
        published: true,
        likes: 28,
      },
      {
        title: 'Authentication with JWT',
        content:
          'JSON Web Tokens (JWT) are a popular method for implementing authentication in web applications. This article explains how JWT works and how to implement it in your application.',
        excerpt: 'Implement secure authentication using JSON Web Tokens.',
        author: users[1]._id,
        tags: ['jwt', 'authentication', 'security'],
        featured: true,
        published: true,
        likes: 89,
      },
      {
        title: 'React Hooks Tutorial',
        content:
          'React Hooks allow you to use state and other React features without writing a class component. This comprehensive tutorial covers useState, useEffect, and custom hooks.',
        excerpt:
          'Learn React Hooks to write more efficient functional components.',
        author: users[3]._id,
        tags: ['react', 'javascript', 'frontend'],
        featured: false,
        published: true,
        likes: 56,
      },
    ]);

    console.log('Created 6 posts');

    // Create comments
    const comments = await Comment.insertMany([
      {
        content: 'Great article! Very helpful for beginners.',
        author: users[1]._id,
        post: posts[0]._id,
        likes: 5,
      },
      {
        content: 'Thanks for this comprehensive guide!',
        author: users[3]._id,
        post: posts[0]._id,
        likes: 3,
      },
      {
        content:
          'I had some issues with async/await before, but this cleared it up!',
        author: users[0]._id,
        post: posts[1]._id,
        likes: 8,
      },
      {
        content: 'Excellent explanation of MongoDB indexing.',
        author: users[2]._id,
        post: posts[2]._id,
        likes: 4,
      },
      {
        content: 'Looking forward to more Express.js tutorials!',
        author: users[1]._id,
        post: posts[3]._id,
        likes: 2,
      },
      {
        content: 'JWT implementation is now crystal clear. Thank you!',
        author: users[3]._id,
        post: posts[4]._id,
        likes: 12,
      },
      {
        content: 'This is the best React Hooks tutorial I\'ve seen.',
        author: users[0]._id,
        post: posts[5]._id,
        likes: 10,
      },
    ]);

    console.log('Created 7 comments');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
