import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Listings from './pages/Listings';
import CreateListing from './pages/CreateListing';
import EditListing from './pages/EditListing';
import UserProfile from './pages/UserProfile';
import Messages from './pages/Messages';

const App = () => {
  return (
    <div className="page-wrapper">
      <Navbar />
      <div className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/listings" element={
            <ProtectedRoute><Listings /></ProtectedRoute>
          } />
          <Route path="/create-listing" element={
            <ProtectedRoute><CreateListing /></ProtectedRoute>
          } />
          <Route path="/edit-listing/:id" element={
            <ProtectedRoute><EditListing /></ProtectedRoute>
          } />
          <Route path="/profile/:id" element={
            <ProtectedRoute><UserProfile /></ProtectedRoute>
          } />
          <Route path="/messages" element={
            <ProtectedRoute><Messages /></ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={
            <div style={{ textAlign: 'center', padding: '5rem 1.5rem' }}>
              <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>404</h1>
              <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>Page not found</p>
            </div>
          } />
        </Routes>
      </div>
      <Footer />
    </div>
  );
};

export default App;
