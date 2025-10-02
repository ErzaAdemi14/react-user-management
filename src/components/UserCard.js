import React from 'react';
import { Link } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const UserCard = ({ user, deleteUser }) => (
  <Card sx={{ mb: 2 }}>
    <CardContent>
      <Typography variant="h6">{user.name}</Typography>
      <Typography>Email: {user.email}</Typography>
      <Typography>Company: {user.company?.name}</Typography>
      <Link to={`/user/${user.id}`}>View Details</Link>
      {deleteUser && (
        <Button
          variant="outlined"
          color="error"
          sx={{ ml: 2 }}
          onClick={() => deleteUser(user.id)}
        >
          Delete
        </Button>
      )}
    </CardContent>
  </Card>
);

export default UserCard;
