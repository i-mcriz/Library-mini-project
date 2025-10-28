# Book Inventory Management System - Frontend

React.js frontend for the Book Inventory Management System with Material-UI.

## Features

- ✅ Add new books with form validation
- ✅ View all books in a responsive table
- ✅ Edit existing book details via modal
- ✅ Delete books with confirmation popup
- ✅ Search and filter by title, author, genre
- ✅ Sort books by various fields
- ✅ Real-time statistics (total books, out-of-stock count)
- ✅ Dark mode toggle
- ✅ Toast notifications for all operations
- ✅ Material-UI components for clean design
- ✅ Responsive layout for all devices
- ✅ No manual refresh needed - dynamic UI updates

## Prerequisites

- Node.js 18+ installed
- Backend server running on http://localhost:5000

## Installation

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Components

### AddBookForm
- Form to add new books
- Client-side validation
- All fields with proper input types

### BookList
- Displays books in a responsive table
- Color-coded stock status chips
- Edit and delete action buttons
- Loading state with spinner
- Empty state message

### EditBookModal
- Modal dialog for editing books
- Pre-filled with existing book data
- Same validation as add form

### DeleteConfirmation
- Confirmation dialog before deletion
- Shows book details to confirm
- Warning message about permanent action

### SearchFilter
- Search by title or author
- Filter by genre and author
- Sort by multiple fields
- Ascending/descending order
- Clear filters button

## Technology Stack

- **React 18** - UI framework
- **Material-UI (MUI)** - Component library
- **Axios** - HTTP client
- **React-Toastify** - Toast notifications
- **React Scripts** - Build tools

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AddBookForm.js
│   │   ├── BookList.js
│   │   ├── EditBookModal.js
│   │   ├── DeleteConfirmation.js
│   │   └── SearchFilter.js
│   ├── services/
│   │   └── api.js          # Axios API calls
│   ├── App.js              # Main component
│   ├── App.css
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

## Features Details

### Form Validation
- Title, Author, Genre: Required fields
- Price: Must be positive number
- Stock: Must be non-negative integer
- Published Year: Between 1000 and current year + 1

### Stock Status Indicators
- 🔴 Red chip: Out of stock (0)
- 🟡 Yellow chip: Low stock (< 10)
- 🟢 Green chip: In stock (≥ 10)

### Dark Mode
- Toggle button in app bar
- Persists theme across all components
- Smooth transitions

### Toast Notifications
- Success: Book added/updated/deleted
- Error: Operation failed with reason
- Auto-dismiss after 3 seconds
- Can be manually closed

## API Integration

The frontend communicates with the backend API at `http://localhost:5000/api/books`

All CRUD operations:
- Create: POST request
- Read: GET request
- Update: PUT request
- Delete: DELETE request

Automatic error handling and user feedback via toasts.

## Building for Production

```bash
npm run build
```

Creates optimized production build in the `build/` folder.

## Troubleshooting

### Backend Connection Issues
- Ensure backend server is running on port 5000
- Check CORS is enabled in backend
- Verify proxy setting in package.json

### Port Already in Use
If port 3000 is busy, React will prompt to use another port (e.g., 3001)

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```
