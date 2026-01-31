"use client";
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative bg-white border-b border-gray-100 px-6 md:px-12 py-5 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="text-xl md:text-2xl font-bold text-[#1a4f8b]">
          <span className="text-blue-400 mr-1">(</span>PhysioCare
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-gray-600 font-medium">
          <button className="text-blue-600 border-b-2 border-blue-600">Home</button>
          <button className="hover:text-blue-600"><a href="#service"> Services</a></button>
          <button className="hover:text-blue-600">Exercises</button>
          <button className="hover:text-blue-600">Contact</button>
        </div>

        {/* Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-2xl text-[#1a4f8b] p-2 focus:outline-none"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden flex flex-col p-6 space-y-4 z-50 border-t border-gray-100">
          <button className="text-left font-bold text-blue-600">Home</button>
          <button className="text-left text-gray-600 border-b pb-2" ><a href="#service"> Services</a></button>
          <button className="text-left text-gray-600 border-b pb-2">Exercises</button>
          <button className="text-left text-gray-600 border-b pb-2">Contact</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;