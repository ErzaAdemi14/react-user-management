import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import UserList from './pages/UserList';
import UserDetails from './pages/UserDetails';
import AddUser from './pages/AddUser';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  const addUser = (newUser) => setUsers([newUser, ...users]);

  const deleteUser = (id) => setUsers(users.filter(user => user.id !== id));

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<UserList users={users} deleteUser={deleteUser} setUsers={setUsers} />}
        />
        <Route path="/user/:id" element={<UserDetails />} />
        <Route
          path="/add-user"
          element={<AddUser addUser={addUser} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
