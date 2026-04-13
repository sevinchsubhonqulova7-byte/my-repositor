import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { GraduationCap, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppData } from './hooks/useAppData';
import ErrorBoundary from './components/ErrorBoundary';

// Main Site Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Subjects from './components/Subjects';
import Courses from './components/Courses';
import Process from './components/Process';
import Teachers from './components/Teachers';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Admin Components
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

function MainSite() {
  const { data, addMessage } = useAppData();

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero stats={data.stats} heroImage={data.heroImage} />
      <Subjects subjects={data.subjects} />
      <Courses courses={data.courses} onEnroll={(courseName, name, phone) => {
        addMessage({
          name,
          phone,
          message: `${courseName} kursiga yozilish uchun so'rov.`,
        });
      }} />
      <Process />
      <Teachers teachers={data.teachers} />
      <Contact contactInfo={data.contactInfo} onSendMessage={addMessage} />
      <Footer />
      
      {/* Floating Admin Link for Preview */}
      <a 
        href="/admin" 
        className="fixed bottom-6 right-6 w-12 h-12 bg-secondary/50 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-text/20 hover:text-accent hover:border-accent transition-all z-40 group"
        title="Admin Panelga o'tish"
      >
        <Lock size={18} />
        <span className="absolute right-full mr-4 px-3 py-1 bg-secondary text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Admin Panel
        </span>
      </a>
    </div>
  );
}

function AdminPanel() {
  const { data, updateData, markMessageAsRead, deleteMessage } = useAppData();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('ali_academy_auth') === 'true';
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('ali_academy_auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('ali_academy_auth');
    navigate('/');
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} credentials={data.adminCredentials} />;
  }

  return (
    <AdminDashboard 
      data={data} 
      updateData={updateData} 
      onLogout={handleLogout}
      markMessageAsRead={markMessageAsRead}
      deleteMessage={deleteMessage}
    />
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center">
        <div className="bg-accent p-4 rounded-2xl animate-bounce mb-4">
          <GraduationCap className="text-white w-12 h-12" />
        </div>
        <div className="text-2xl font-serif font-bold tracking-tighter text-white">
          ALI <span className="text-accent">ACADEMY</span>
        </div>
        <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full bg-accent"
          />
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<MainSite />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}
