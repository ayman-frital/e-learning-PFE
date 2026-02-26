import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

import Navbar from '@/components/Navbar';
import ErrorBoundary from '@/components/ErrorBoundary';
import AuthProvider from '@/app/providers/AuthProvider';
import AppRouter from '@/app/router';
import { TOAST_CONFIG } from '@/shared/config/constants';

const App = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ToastContainer {...TOAST_CONFIG} />
        <AuthProvider> 
          <Navbar />
          <AppRouter />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
