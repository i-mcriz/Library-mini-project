import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  IconButton,
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Chip,
  Stack
} from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import SearchFilter from './components/SearchFilter';
import './App.css';

// Sample/mock data for standalone frontend
const SAMPLE_BOOKS = [
  {
    _id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    price: 12.99,
    stock: 25,
    publishedYear: 1925,
    createdAt: new Date('2024-01-15')
  },
  {
    _id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    price: 14.99,
    stock: 0,
    publishedYear: 1960,
    createdAt: new Date('2024-02-10')
  },
  {
    _id: '3',
    title: '1984',
    author: 'George Orwell',
    genre: 'Dystopian',
    price: 13.99,
    stock: 30,
    publishedYear: 1949,
    createdAt: new Date('2024-03-05')
  },
  {
    _id: '4',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    price: 11.99,
    stock: 15,
    publishedYear: 1813,
    createdAt: new Date('2024-04-20')
  },
  {
    _id: '5',
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    genre: 'Fiction',
    price: 10.99,
    stock: 20,
    publishedYear: 1951,
    createdAt: new Date('2024-05-12')
  },
  {
    _id: '6',
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    genre: 'Fantasy',
    price: 15.99,
    stock: 40,
    publishedYear: 1997,
    createdAt: new Date('2024-06-01')
  }
];

function App() {
  const [books, setBooks] = useState(SAMPLE_BOOKS);
  const [filteredBooks, setFilteredBooks] = useState(SAMPLE_BOOKS);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [stats, setStats] = useState({ total: 0, outOfStock: 0 });
  const [nextId, setNextId] = useState(7);

  // Theme
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });

  // Calculate stats and update filtered books whenever books change
  useEffect(() => {
    const total = books.length;
    const outOfStock = books.filter(book => book.stock === 0).length;
    setStats({ total, outOfStock });
  }, [books]);

  const handleAddBook = (bookData) => {
    try {
      const newBook = {
        ...bookData,
        _id: nextId.toString(),
        createdAt: new Date(),
      };
      setBooks([...books, newBook]);
      setFilteredBooks([...filteredBooks, newBook]);
      setNextId(nextId + 1);
      toast.success('Book added successfully!');
    } catch (error) {
      toast.error('Failed to add book');
      console.error('Error adding book:', error);
    }
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setEditModalOpen(true);
  };

  const handleEditBook = (bookData) => {
    try {
      const updatedBooks = books.map(book =>
        book._id === selectedBook._id ? { ...book, ...bookData } : book
      );
      setBooks(updatedBooks);
      
      const updatedFiltered = filteredBooks.map(book =>
        book._id === selectedBook._id ? { ...book, ...bookData } : book
      );
      setFilteredBooks(updatedFiltered);
      
      toast.success('Book updated successfully!');
      setEditModalOpen(false);
    } catch (error) {
      toast.error('Failed to update book');
      console.error('Error updating book:', error);
    }
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleDeleteBook = () => {
    try {
      const updatedBooks = books.filter(book => book._id !== selectedBook._id);
      setBooks(updatedBooks);
      
      const updatedFiltered = filteredBooks.filter(book => book._id !== selectedBook._id);
      setFilteredBooks(updatedFiltered);
      
      toast.success('Book deleted successfully!');
      setDeleteModalOpen(false);
    } catch (error) {
      toast.error('Failed to delete book');
      console.error('Error deleting book:', error);
    }
  };

  const handleSearch = (searchParams) => {
    let filtered = [...books];

    // Search by title or author
    if (searchParams.search) {
      const searchTerm = searchParams.search.toLowerCase();
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
      );
    }

    // Filter by genre
    if (searchParams.genre) {
      filtered = filtered.filter(book =>
        book.genre.toLowerCase().includes(searchParams.genre.toLowerCase())
      );
    }

    // Filter by author
    if (searchParams.author) {
      filtered = filtered.filter(book =>
        book.author.toLowerCase().includes(searchParams.author.toLowerCase())
      );
    }

    // Sort
    if (searchParams.sortBy) {
      filtered.sort((a, b) => {
        const order = searchParams.order === 'asc' ? 1 : -1;
        if (a[searchParams.sortBy] < b[searchParams.sortBy]) return -order;
        if (a[searchParams.sortBy] > b[searchParams.sortBy]) return order;
        return 0;
      });
    }

    setFilteredBooks(filtered);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              📚 Book Inventory Management System
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip 
                label={`Total Books: ${stats.total}`} 
                color="primary" 
                variant="outlined"
                sx={{ color: 'white', borderColor: 'white' }}
              />
              <Chip 
                label={`Out of Stock: ${stats.outOfStock}`} 
                color="error" 
                variant="outlined"
                sx={{ color: 'white', borderColor: 'white' }}
              />
              <IconButton onClick={toggleDarkMode} color="inherit">
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Stack>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
          {/* Add Book Form */}
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              ➕ Add New Book
            </Typography>
            <AddBookForm onSubmit={handleAddBook} />
          </Paper>

          {/* Search and Filter */}
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
              🔍 Search & Filter
            </Typography>
            <SearchFilter onSearch={handleSearch} />
          </Paper>

          {/* Book List */}
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              📖 Book Inventory ({filteredBooks.length} books)
            </Typography>
            <BookList
              books={filteredBooks}
              loading={loading}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
            />
          </Paper>
        </Container>

        {/* Edit Modal */}
        <EditBookModal
          open={editModalOpen}
          book={selectedBook}
          onClose={() => setEditModalOpen(false)}
          onSubmit={handleEditBook}
        />

        {/* Delete Confirmation */}
        <DeleteConfirmation
          open={deleteModalOpen}
          book={selectedBook}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={handleDeleteBook}
        />

        {/* Toast Container */}
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={darkMode ? 'dark' : 'light'}
        />
      </Box>
    </ThemeProvider>
  );
}

export default App;
