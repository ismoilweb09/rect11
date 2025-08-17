import React from 'react';
import Navbar from './components/Navbar';
import Breadcrumb from './components/Breadcrumb';
import { Outlet } from 'react-router-dom';

const App = () => {
  return (
    <>
      <Navbar />
      <Breadcrumb />
      <Outlet />
    </>
  );
};

export default App;