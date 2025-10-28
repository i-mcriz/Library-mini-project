# Book Inventory Management System - Backend

Node.js + Express + MongoDB backend for the Book Inventory Management System.

## Features

- RESTful API for book management (CRUD operations)
- MongoDB database with Mongoose ODM
- Input validation and error handling
- Search and filter functionality
- CORS enabled for frontend integration

## Prerequisites

- Node.js 18+ installed
- MongoDB installed locally OR MongoDB Atlas account

## Installation

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update the MongoDB URI if needed
   - For local MongoDB: `mongodb://localhost:27017/book_inventory`
   - For MongoDB Atlas: `mongodb+srv://username:password@cluster.mongodb.net/book_inventory`

## Running the Application

### Development mode (with auto-restart):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Books

- `POST /api/books` - Add a new book
- `GET /api/books` - Get all books (with optional search/filter)
- `GET /api/books/:id` - Get a single book by ID
- `PUT /api/books/:id` - Update a book's details
- `DELETE /api/books/:id` - Delete a book

### Query Parameters for GET /api/books

- `search` - Search by title or author
- `genre` - Filter by genre
- `author` - Filter by author
- `sortBy` - Sort by field (default: createdAt)
- `order` - Sort order: asc/desc (default: desc)

## Book Schema

```javascript
{
  title: String (required),
  author: String (required),
  genre: String (required),
  price: Number (required),
  stock: Number (default: 0),
  publishedYear: Number,
  createdAt: Date (auto-generated)
}
```

## MongoDB Setup

### Local MongoDB:
1. Install MongoDB Community Server
2. Start MongoDB service
3. Database will be created automatically on first API call

### MongoDB Atlas (Cloud):
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for testing)
5. Get your connection string and update `.env`

## Project Structure

```
backend/
├── models/
│   └── Book.js          # Mongoose schema
├── routes/
│   └── bookRoutes.js    # API routes
├── .env                 # Environment variables
├── .gitignore
├── package.json
└── server.js            # Entry point
```

## Error Handling

All API responses follow this format:

Success:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

Error:
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error"
}
```
