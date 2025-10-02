import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!user) return <Typography>Loading...</Typography>;

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>{user.name}</Typography>
      <Typography>Email: {user.email}</Typography>
      <Typography>Phone: {user.phone}</Typography>
      <Typography>Website: {user.website}</Typography>
      <Typography>Address: {user.address.street}, {user.address.city}</Typography>
    </Container>
  );
};

export default UserDetails;
