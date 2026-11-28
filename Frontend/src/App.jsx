import React from 'react'
import Home from './pages/Home.jsx'
import { Route,Routes } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Admin from './pages/Admin.jsx'
import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux";
import { setAuthenticated,authCheckComplete } from './redux/authSlice.js'
import { getCurrentUser } from './api/authApi.js'

const ProtectedRoute = ({ children, adminOnly = false }) => {
   const { isAuthenticated, user, authChecking } = useSelector(
    (state) => state.auth
  );

  if (authChecking) return <h2>Loading...</h2>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

const App = () => {
    const dispatch = useDispatch();

  useEffect(() => {

    const checkAuth = async () => {

      try {
        const res = await getCurrentUser();

        dispatch(setAuthenticated(res.data.user));

      } catch (error) {

        dispatch(authCheckComplete());

      }
    };

    checkAuth();
      }, [dispatch]);
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/admin" element={<ProtectedRoute adminOnly><Admin/></ProtectedRoute>} />
    </Routes>
  )
}
   
export default App