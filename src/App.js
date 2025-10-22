import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signin from './pages/Signin';
import Shop from './pages/Shop';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile';
import AssetsTest from './pages/AssetsTest';
import './App.css';

function BodyBackgroundSetter(){
  const location = useLocation();
  useEffect(()=>{
    // choose background by path
    let bgUrl = '/uploads/header.jpg';
    if (location.pathname === '/shop') bgUrl = '/uploads/menubg.jpg';
    const svgFallback = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="100%" height="100%" fill="#efe7df"/></svg>')}`;
    document.body.style.backgroundImage = `url('${bgUrl}'), url('${svgFallback}')`;
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundSize = 'cover';
  }, [location.pathname]);
  return null;
}

function App(){
  return (
    <BrowserRouter>
      <BodyBackgroundSetter />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signin" element={<Signin/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/feedback" element={<Feedback/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/assets-test" element={<AssetsTest/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
