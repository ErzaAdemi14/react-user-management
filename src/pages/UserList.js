import React, { useState } from 'react';
import UserCard from '../components/UserCard';
import SearchBar from '../components/SearchBar';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

const UserList = ({ users, deleteUser, setUsers }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const navigate = useNavigate();

  const toggleSort = () => {
    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortOrder(newOrder);
    setUsers([...users].sort((a, b) => {
      if (a.name.toLowerCase() < b.name.toLowerCase()) return newOrder === 'asc' ? -1 : 1;
      if (a.name.toLowerCase() > b.name.toLowerCase()) return newOrder === 'asc' ? 1 : -1;
      return 0;
    }));
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container>
      <Button variant="contained" sx={{ my: 2, mr: 2 }} onClick={toggleSort}>
        Sort by Name ({sortOrder})
      </Button>
      <Button variant="contained" sx={{ my: 2 }} onClick={() => navigate('/add-user')}>
        Add New User
      </Button>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {filteredUsers.map(user => (
        <UserCard key={user.id} user={user} deleteUser={deleteUser} />
      ))}
    </Container>
  );
};

export default UserList;
