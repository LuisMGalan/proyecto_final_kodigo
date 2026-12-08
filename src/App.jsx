import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';
import Posts from './pages/Posts';
import UserPosts from './pages/UserPosts';

import './App.css';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/usuarios" element={<Users />} />
        <Route path="/publicaciones" element={<Posts />} />
        <Route path="/usuarios/:id/publicaciones" element={<UserPosts />} />
      </Routes>
    </>
  );
}

export default App;