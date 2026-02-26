import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '@/features/auth/ui/ProtectedRoute';

import Login from '@/pages/auth/Login';
import Signup from '@/pages/auth/Signup';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';
import Home from '@/pages/Home';
import UserDashboard from '@/pages/user/UserDashboard';
import LearningPaths from '@/pages/user/LearningPaths';
import SubcategoryList from '@/pages/user/SubcategoryList';
import Communities from '@/pages/user/Communities';
import Blog from '@/pages/user/Blog';
import CreatePost from '@/pages/user/CreatePost';
import Ressources from '@/pages/user/Resources';
import Subcategory from '@/pages/user/Subcategory';
import Technology from '@/pages/user/Technology';
import ViewModules from '@/pages/user/ViewModules';
import ViewLessons from '@/pages/user/ViewLessons';
import LessonPlayer from '@/pages/user/LessonPlayer';
import ProgressDashboard from '@/pages/user/ProgressDashboard';
import Profile from '@/pages/Profile';
import Contact from '@/pages/user/Contact';
import About from '@/pages/user/About';

import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminCategories from '@/pages/admin/AdminCategories';
import ManagePosts from '@/pages/admin/ManagePosts';
import CreatePaths from '@/pages/admin/CreatePaths';
import AllPaths from '@/pages/admin/AllPaths';
import Users from '@/pages/admin/Users';
import ModifyPath from '@/pages/admin/ModifyPath';
import AllPosts from '@/pages/admin/AllPosts';
import CreateCommunity from '@/pages/admin/CreateCommunity';
import ManageParticipants from '@/pages/admin/ManageParticipants';
import AllCommunities from '@/pages/admin/AllCommunities';
import AdminModules from '@/pages/admin/AdminModules';
import AdminLessons from '@/pages/admin/AdminLessons';

const AppRouter = () => {
  const { isAuthenticated, isAdmin } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/signup" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Signup />} />
      <Route path='/forgot-password' element={<ForgotPassword />}/>
      <Route path='/reset-password/:token' element={<ResetPassword />} />

      {/* Protected routes */}
      <Route path="/dashboard" element={
        isAuthenticated 
          ? (isAdmin ? <Navigate to="/admin" /> : <UserDashboard />)
          : <Navigate to="/login" />
      } />
       <Route path="/learning-paths" element={
        isAuthenticated ? <LearningPaths /> : <Navigate to="/login" />
      } />
      <Route  path="/communities" element={isAuthenticated ?  <SubcategoryList /> : <Navigate to="/login" />} />
      <Route path="/communities/:subcategory" element={isAuthenticated ? <Communities /> : <Navigate to="/login" />} />
      <Route path="/blog" element={
        isAuthenticated ? <Blog /> : <Navigate to="/login" />
      } />
      <Route path="blog/create-post" element={
        isAuthenticated ? <CreatePost /> : <Navigate to="/login" />
      } />
      <Route path="/resources" element={
        isAuthenticated && !isAdmin ? <Ressources /> : <Navigate to="/login" />
      } />
       <Route path="/subcategory/:id" element={isAuthenticated ? <Subcategory /> : <Navigate to="/login" />} />
       <Route path="/technology/:pathId/:techId" element={isAuthenticated ? <Technology /> : <Navigate to="/login" />} />
      <Route path="/learning-paths/:pathId/modules" element={isAuthenticated ? <ViewModules /> : <Navigate to="/login" />} />
      <Route path="/modules/:moduleId/lessons" element={isAuthenticated ? <ViewLessons /> : <Navigate to="/login" />} />
      <Route path="/lessons/:lessonId" element={isAuthenticated ? <LessonPlayer /> : <Navigate to="/login" />} />
      <Route path="/progress" element={isAuthenticated ? <ProgressDashboard /> : <Navigate to="/login" />} />

      <Route path="/admin" element={
        isAuthenticated && isAdmin 
          ? <AdminDashboard /> 
          : (isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />)
      } />
      <Route path="/profile" element={
        isAuthenticated 
          ? <Profile /> 
          : <Navigate to="/login" />
      } />
      <Route path="/contact" element={
        isAuthenticated && !isAdmin 
          ? <Contact /> 
          : <Navigate to="/login" />
      } />
      <Route path="/about" element={<About /> } />

      <Route path="/manage-posts" element={
        isAuthenticated && isAdmin ? <ManagePosts /> : <Navigate to="/login" />
      } />
      <Route path="/admin/learning-paths/create" element={
        isAuthenticated && isAdmin ? <CreatePaths /> : <Navigate to="/login" />
      } />
      <Route path="/admin/learning-paths/all" element={
        isAuthenticated && isAdmin ? <AllPaths /> : <Navigate to="/login" />
      } />
      <Route path="/admin/users" element={
        isAuthenticated && isAdmin ? <Users /> : <Navigate to="/login" />
      } />
      <Route path="/modify-path/:id" element={
        isAuthenticated && isAdmin ? <ModifyPath /> : <Navigate to="/login" />
    } />
    <Route path="/admin/posts" element={
        isAuthenticated && isAdmin ? <AllPosts /> : <Navigate to="/login" />
    } />
    <Route path="/admin/categories" element={
        isAuthenticated && isAdmin ? <AdminCategories /> : <Navigate to="/login" />
    } />
    <Route path="/admin/communities/create" element={
        isAuthenticated && isAdmin ? <CreateCommunity /> : <Navigate to="/login" />
    } />
    <Route path="/admin/communities/manage" element={
        isAuthenticated && isAdmin ? <ManageParticipants /> : <Navigate to="/login" />
    } />
     <Route path="/admin/communities/all" element={
        isAuthenticated && isAdmin ? <AllCommunities /> : <Navigate to="/login" />
    } />
    <Route path="/admin/learning-paths/:pathId/modules" element={
        isAuthenticated && isAdmin ? <AdminModules /> : <Navigate to="/login" />
    } />
    <Route path="/admin/modules/:moduleId/lessons" element={
        isAuthenticated && isAdmin ? <AdminLessons /> : <Navigate to="/login" />
    } />
   
    </Routes>
  );
};

export default AppRouter;