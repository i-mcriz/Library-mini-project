import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  CircularProgress,
  Box,
  Typography
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

const BookList = ({ books, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  if (!books || books.length === 0) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <Typography variant="h6" color="text.secondary">
          No books found. Add your first book!
        </Typography>
      </Box>
    );
  }

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Title</strong></TableCell>
            <TableCell><strong>Author</strong></TableCell>
            <TableCell><strong>Genre</strong></TableCell>
            <TableCell align="right"><strong>Price</strong></TableCell>
            <TableCell align="center"><strong>Stock</strong></TableCell>
            <TableCell align="center"><strong>Year</strong></TableCell>
            <TableCell align="center"><strong>Status</strong></TableCell>
            <TableCell align="center"><strong>Actions</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {books.map((book) => (
            <TableRow 
              key={book._id}
              sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
            >
              <TableCell>{book.title}</TableCell>
              <TableCell>{book.author}</TableCell>
              <TableCell>{book.genre}</TableCell>
              <TableCell align="right">${book.price.toFixed(2)}</TableCell>
              <TableCell align="center">
                <Chip 
                  label={book.stock} 
                  color={book.stock === 0 ? 'error' : book.stock < 10 ? 'warning' : 'success'}
                  size="small"
                />
              </TableCell>
              <TableCell align="center">
                {book.publishedYear || 'N/A'}
              </TableCell>
              <TableCell align="center">
                {book.stock === 0 ? (
                  <Chip label="Out of Stock" color="error" size="small" />
                ) : (
                  <Chip label="In Stock" color="success" size="small" />
                )}
              </TableCell>
              <TableCell align="center">
                <IconButton 
                  color="primary" 
                  onClick={() => onEdit(book)}
                  size="small"
                  title="Edit"
                >
                  <EditIcon />
                </IconButton>
                <IconButton 
                  color="error" 
                  onClick={() => onDelete(book)}
                  size="small"
                  title="Delete"
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default BookList;
