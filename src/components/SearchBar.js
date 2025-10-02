import React from 'react';
import TextField from '@mui/material/TextField';

const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <TextField
    label="Search by name or email"
    variant="outlined"
    value={searchTerm}
    onChange={e => setSearchTerm(e.target.value)}
    fullWidth
    margin="normal"
  />
);

export default SearchBar;
