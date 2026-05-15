import React from 'react';
import { Link, Outlet } from 'react-router';

function MainLayout() {
  return (
    <div>
        <nav className="flex gap-2 bg-emerald-300 font-bold">
            <Link to="/">Home</Link>
            <Link to="/blog-list">Blog List</Link>
            <Link to="/admin">Admin</Link>
            </nav>
            <Outlet />
            </div>
  );
}

export default MainLayout;