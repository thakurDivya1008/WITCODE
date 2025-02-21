
import React, { useState } from 'react';
import { BrowserRouter as Router, NavLink, Route, Routes } from 'react-router-dom';

// import About from '../LandingPage/AboutUs/About';
import Home from '../Components/Home/Home.jsx';
// import Resource from '../LandingPage/Resources/Resource';
// import Contact from '../LandingPage/ContactUs/contact';

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      {/* Navbar Section */}
      <nav className="bg-black text-white p-4 sticky top-0 z-50">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <div className="text-2xl font-bold cursor-pointer">WITCODE</div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6">
            <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/" className="hover:text-gray-400">Home</NavLink>
            </li>
             <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/about" className="hover:text-gray-400">About</NavLink>
            </li>
            <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/events" className="hover:text-gray-400">Events</NavLink>
            </li>
            <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/resource" className="hover:text-gray-400">Resource</NavLink>
            </li>
            {/* <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/contact" className="hover:text-gray-400">Contact</NavLink>
            </li> */}
             <li className="hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded p-2">
              <NavLink to="/membership" className="hover:text-gray-400">Membership</NavLink>
            </li>  
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {/* Hamburger Icon */}
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <ul className="md:hidden flex flex-col bg-black text-white w-full absolute top-16 left-0 right-0 shadow-lg">
            <li className="p-4 border-b border-gray-600">
              <NavLink to="/" className="block" onClick={() => setIsMenuOpen(false)}>Home</NavLink>
            </li>
            <li className="p-4 border-b border-gray-600">
              <NavLink to="/about" className="block" onClick={() => setIsMenuOpen(false)}>About</NavLink>
            </li>
            <li className="p-4 border-b border-gray-600">
              <NavLink to="/events" className="block" onClick={() => setIsMenuOpen(false)}>Events</NavLink>
            </li>
            <li className="p-4 border-b border-gray-600">
              <NavLink to="/resource" className="block" onClick={() => setIsMenuOpen(false)}>Resource</NavLink>
            </li>
            {/* <li className="p-4 border-b border-gray-600">
              <NavLink to="/contact" className="block" onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
            </li> */}
            <li className="p-4 border-b border-gray-600">
              <NavLink to="/membership" className="block" onClick={() => setIsMenuOpen(false)}>Membership</NavLink>
            </li>
          </ul>
        )}
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} />
        
        <Route path="/resource" element={<Resource />} /> */}
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </Router>
  );
};

export default Nav;
