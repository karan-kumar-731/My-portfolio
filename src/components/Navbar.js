import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <span className="text-2xl font-bold text-blue-700">Karan Kumar</span>

        {/* Hamburger for Mobile */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {menuOpen ? (
              <FaTimes className="text-2xl text-blue-700" />
            ) : (
              <FaBars className="text-2xl text-blue-700" />
            )}
          </button>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-lg items-center">
          <li>
            <a href="#home" className="hover:text-blue-700 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-blue-700 transition">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="hover:text-blue-700 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#experience" className="hover:text-blue-700 transition">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-blue-700 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-blue-700 transition">
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://github.com/karan-kumar-731"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="inline text-xl hover:text-gray-700" />
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/karan-kumar-623852258"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="inline text-xl hover:text-blue-500" />
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-center space-y-4 pb-4 text-lg bg-white shadow-md">
          <li>
            <a href="#home" onClick={toggleMenu} className="hover:text-blue-700 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={toggleMenu} className="hover:text-blue-700 transition">
              About
            </a>
          </li>
          <li>
            <a href="#skills" onClick={toggleMenu} className="hover:text-blue-700 transition">
              Skills
            </a>
          </li>
          <li>
            <a href="#experience" onClick={toggleMenu} className="hover:text-blue-700 transition">
              Experience
            </a>
          </li>
          <li>
            <a href="#projects" onClick={toggleMenu} className="hover:text-blue-700 transition">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={toggleMenu} className="hover:text-blue-700 transition">
              Contact
            </a>
          </li>
          <li>
            <a
              href="https://github.com/karan-kumar-731"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-700"
            >
              <FaGithub className="inline text-xl" />
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/karan-kumar-623852258"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500"
            >
              <FaLinkedin className="inline text-xl" />
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
