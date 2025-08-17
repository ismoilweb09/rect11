import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/clicon.png';
import { CiSearch } from 'react-icons/ci';
import { IoCartOutline } from 'react-icons/io5';
import { IoMdHeartEmpty } from 'react-icons/io';
import { GoPerson } from 'react-icons/go';

const Navbar = () => {
  const pages = [
    { path: '/cart', icon: <IoCartOutline />, label: 'Cart' },
    { path: '/saved', icon: <IoMdHeartEmpty />, label: 'Saved Items' },
    { path: '/person', icon: <GoPerson />, label: 'Profile' },
  ];

  return (
    <header className="bg-[#186392]">
      <nav className="container mx-auto flex items-center justify-between max-w-7xl p-4">
        <div>
          <Link to="/">
            <img src={logo} alt="Clicon E-Commerce Logo" className="h-10" />
          </Link>
        </div>
        <div className="flex items-center relative max-w-lg w-full">
          <input
            id="search"
            type="text"
            className="bg-white rounded-sm pl-3 pr-10 text-sm py-3 w-full focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Search for anything..."
            aria-label="Search products"
          />
          <CiSearch className="absolute right-3 text-gray-500 text-xl" />
        </div>
        <div className="flex items-center gap-6">
          {pages.map((page) => (
            <Link
              key={page.path}
              to={page.path}
              className="text-white text-2xl hover:text-orange-400"
              aria-label={page.label}
            >
              {page.icon}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
