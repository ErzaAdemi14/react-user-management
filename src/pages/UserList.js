
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import Header from '../components/Header';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

const UserList = ({ users, setUsers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Header />
      <Container sx={{ mt: 2, mb: 8 }}>
        {/* Search Bar */}
        <Box sx={{ mb: 3 }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </Box>

        {/* User Cards */}
        <Grid container spacing={3}>
          {filteredUsers.map((user) => (
            <Grid item xs={12} sm={6} md={4} key={user.id}>
              <UserCard user={user} deleteUser={() => deleteUser(user.id)} />
            </Grid>
          ))}
        </Grid>

        {/* Floating Add Button with Tooltip */}
        <Tooltip title="Add New User" arrow>
          <Fab
            color="primary"
            aria-label="add"
            sx={{ position: 'fixed', bottom: 30, right: 30 }}
            onClick={() => navigate('/add-user')}
          >
            <AddIcon />
          </Fab>
        </Tooltip>
      </Container>
    </>
  );
};

export default UserList;
