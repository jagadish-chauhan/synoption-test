import { Routes, Route } from 'react-router-dom';
import UserListPage from './pages/UserListPage';
import AddUserPage from './pages/AddUserPage';
import EditUserPage from './pages/EditUserPage';
import UserDetailsPage from './pages/UserDetailsPage';

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<UserListPage />} />
      <Route path="/add" element={<AddUserPage />} />
      <Route path="/edit/:id" element={<EditUserPage />} />
      <Route path="/user/:id" element={<UserDetailsPage />} />
    </Routes>
  );
};