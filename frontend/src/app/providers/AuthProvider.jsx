import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { login, logout } from '@/features/auth/model/authSlice';
import { authService } from '@/features/auth/api/authService';

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = await authService.checkAuth();
        
        dispatch(login({ 
          isAuthenticated: true, 
          isAdmin: userData.isAdmin,
          user: userData, 
        }));
      } catch (err) {
        dispatch(logout()); 
      } finally {
        setAuthChecked(true); 
      }
    };
  
    checkAuth();
  }, [dispatch]);
  
  if (!authChecked) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
};

export default AuthProvider;