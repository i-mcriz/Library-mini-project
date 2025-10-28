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
import { getBooks, addBook, updateBook, deleteBook } from './services/api';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [stats, setStats] = useState({ total: 0, outOfStock: 0 });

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

  // Fetch books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async (searchParams = {}) => {
    try {
      setLoading(true);
      const response = await getBooks(searchParams);
      setBooks(response.data.data);
      setFilteredBooks(response.data.data);
      setStats({
        total: response.data.count,
        outOfStock: response.data.outOfStock
      });
    } catch (error) {
      // Show warning instead of error when backend is offline
      toast.warning('Backend not connected. UI will load without data.');
      console.error('Error fetching books:', error);
      // Set empty state so UI can still render
      setBooks([]);
      setFilteredBooks([]);
      setStats({ total: 0, outOfStock: 0 });
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const response = await addBook(bookData);
      if (response.data.success) {
        toast.success('Book added successfully!');
        fetchBooks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add book');
      console.error('Error adding book:', error);
    }
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setEditModalOpen(true);
  };

  const handleEditBook = async (bookData) => {
    try {
      const response = await updateBook(selectedBook._id, bookData);
      if (response.data.success) {
        toast.success('Book updated successfully!');
        setEditModalOpen(false);
        fetchBooks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update book');
      console.error('Error updating book:', error);
    }
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleDeleteBook = async () => {
    try {
      const response = await deleteBook(selectedBook._id);
      if (response.data.success) {
        toast.success('Book deleted successfully!');
        setDeleteModalOpen(false);
        fetchBooks();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete book');
      console.error('Error deleting book:', error);
    }
  };

  const handleSearch = (searchParams) => {
    fetchBooks(searchParams);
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
              📚 Book Inventory Management
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip 
                label={`Total: ${stats.total}`} 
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
              Add New Book
            </Typography>
            <AddBookForm onSubmit={handleAddBook} />
          </Paper>

          {/* Search and Filter */}
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <SearchFilter onSearch={handleSearch} />
          </Paper>

          {/* Book List */}
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
              Book List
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
