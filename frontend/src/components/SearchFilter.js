import React, { useState } from 'react';
import {
  Grid,
  TextField,
  Button,
  Box,
  MenuItem
} from '@mui/material';
import { Search as SearchIcon, Clear as ClearIcon } from '@mui/icons-material';

const SearchFilter = ({ onSearch }) => {
  const [searchParams, setSearchParams] = useState({
    search: '',
    genre: '',
    author: '',
    sortBy: 'createdAt',
    order: 'desc'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchParams({
      ...searchParams,
      [name]: value
    });
  };

  const handleSearch = () => {
    // Filter out empty values
    const filteredParams = Object.entries(searchParams).reduce((acc, [key, value]) => {
      if (value) {
        acc[key] = value;
      }
      return acc;
    }, {});
    
    onSearch(filteredParams);
  };

  const handleClear = () => {
    setSearchParams({
      search: '',
      genre: '',
      author: '',
      sortBy: 'createdAt',
      order: 'desc'
    });
    onSearch({});
  };

  return (
    <Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <TextField
            fullWidth
            label="Search (Title/Author)"
            name="search"
            value={searchParams.search}
            onChange={handleChange}
            placeholder="Search books..."
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            label="Genre"
            name="genre"
            value={searchParams.genre}
            onChange={handleChange}
            placeholder="Filter by genre"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            label="Author"
            name="author"
            value={searchParams.author}
            onChange={handleChange}
            placeholder="Filter by author"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <TextField
            fullWidth
            select
            label="Sort By"
            name="sortBy"
            value={searchParams.sortBy}
            onChange={handleChange}
          >
            <MenuItem value="createdAt">Date Added</MenuItem>
            <MenuItem value="title">Title</MenuItem>
            <MenuItem value="author">Author</MenuItem>
            <MenuItem value="price">Price</MenuItem>
            <MenuItem value="stock">Stock</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={1.5}>
          <TextField
            fullWidth
            select
            label="Order"
            name="order"
            value={searchParams.order}
            onChange={handleChange}
          >
            <MenuItem value="asc">Ascending</MenuItem>
            <MenuItem value="desc">Descending</MenuItem>
          </TextField>
        </Grid>
        <Grid item xs={12} sm={6} md={1.5}>
          <Box display="flex" gap={1} height="100%">
            <Button
              variant="contained"
              color="primary"
              onClick={handleSearch}
              startIcon={<SearchIcon />}
              fullWidth
            >
              Search
            </Button>
            <Button
              variant="outlined"
              onClick={handleClear}
              startIcon={<ClearIcon />}
              fullWidth
            >
              Clear
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SearchFilter;
