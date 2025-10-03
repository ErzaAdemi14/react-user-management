
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

const UserCard = ({ user, deleteUser }) => {
  const navigate = useNavigate();

  return (
    <Card sx={{ minWidth: 250, ':hover': { boxShadow: 8 }, cursor: 'pointer' }}>
      <CardContent onClick={() => navigate(`/user/${user.id}`)}>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Avatar sx={{ bgcolor: '#1976d2' }}>{user.name[0]}</Avatar>
          <Typography variant="h6">{user.name}</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary">
          {user.email}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {user.company?.name}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="error" onClick={deleteUser}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default UserCard;
