import React, { useState, useEffect } from 'react';
import LandingPage from './app/page';
import LoginPage from './app/login/page';
import SignUpPage from './app/signup/page';
import DashboardPage from './app/dashboard/page';

export default function App() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Multi-route routing
  if (currentPath === '/signup') {
    return <SignUpPage />;
  }

  if (currentPath === '/login') {
    return <LoginPage />;
  }

  if (currentPath === '/dashboard') {
    return <DashboardPage />;
  }

  // Root landing page
  return <LandingPage />;
}
