import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/UP_LOGO.png';
import { FaFacebook, FaTwitter, FaInstagram, FaEnvelope, FaPhone, FaChevronDown, FaBars, FaTimes, FaHeart } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [hoveredNav, setHoveredNav] = useState(null);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/About', label: 'About Us', dropdown: true },
    { path: '/programs', label: 'Programs' },
    { path: '/news-events', label: 'News & Events' },
    { path: '/development', label: 'Development' },
    { path: '/contact', label: 'Contact' },
  ];

  const aboutDropdownItems = [
    { path: '/history', label: 'Our History' },
    { path: '/leadership', label: 'Leadership' },
    { path: '/mission', label: 'Mission & Vision' },
  ];

  return (
    <>
      {/* Top Header Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          {/* Contact Info */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 mb-2 md:mb-0">
            <div className="flex items-center gap-2 group ml-12">
              <FaEnvelope className="text-blue-200 group-hover:text-white transition-colors  duration-300 transform group-hover:scale-110" />
              <span className="group-hover:text-blue-100 transition-colors duration-300 ">
                info@ethiopianwomansfederation.org
              </span>
            </div>
            <div className="flex items-center gap-2 group">
              <FaPhone className="text-blue-200 group-hover:text-white transition-colors duration-300 transform group-hover:scale-110" />
              <span className="group-hover:text-blue-100 transition-colors duration-300">
                +251 11 123 4567
              </span>
            </div>
          </div>

          {/* Social Media & Language */}
          <div className="flex items-center gap-4">
            <div className="flex gap-3">
              <Link to="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:rotate-12 group">
                <FaFacebook size={16} className="text-blue-200 group-hover:text-white transition-colors duration-300" />
              </Link>
              <Link to="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:-rotate-12 group">
                <FaTwitter size={16} className="text-blue-200 group-hover:text-white transition-colors duration-300" />
              </Link>
              <Link to="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:rotate-12 group">
                <FaInstagram size={16} className="text-blue-200 group-hover:text-white transition-colors duration-300" />
              </Link>
            </div>

            <select className="bg-purple-500 hover:bg-purple-400 text-white border-none rounded-lg px-3 py-1 text-sm transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg">
              <option>English</option>
              <option>Amharic</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50 p-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3">
            {/* Logo with Enhanced Zoom Effect */}
            <Link 
              to="/" 
              className="flex items-center space-x-4 group relative"
              onMouseEnter={() => setHoveredNav('logo')}
              onMouseLeave={() => setHoveredNav(null)}
            >
              {/* Animated Logo Container */}
              <div className="relative">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full shadow-xl border-4 border-white bg-white p-1 transition-all duration-700 transform group-hover:scale-125 group-hover:rotate-3 group-hover:shadow-2xl overflow-hidden">
                  <img
                    src={logo}
                    alt="EWF Logo"
                    className="w-full h-full object-contain rounded-full transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 blur-md transition-all duration-700 transform group-hover:scale-125 -z-10"></div>
                
                {/* Pulse Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-blue-300 group-hover:animate-pulse transition-all duration-500"></div>
              </div>

              {/* Text with Enhanced Hover Effects */}
              <div className="hidden md:block transition-all duration-500 transform group-hover:translate-x-2">
                <h1 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-500 leading-tight">
                  የኢትዮጵያ ሴቶች ፌዴሬሽን
                </h1>
                <p className="text-sm text-gray-600 group-hover:text-blue-500 transition-colors duration-500 font-medium">
                  Ethiopian Women's Federation
                </p>
                <p className="text-xs text-gray-500 group-hover:text-purple-500 transition-colors duration-500 mt-1">
                </p>
              </div>
            </Link>

            {/* Desktop Navigation with Beautiful Hover Effects */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.path} className="relative">
                  {item.dropdown ? (
                    <button
                      className="flex items-center px-5 py-3 text-gray-700 font-medium rounded-xl transition-all duration-500 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 group relative overflow-hidden"
                      onClick={() => toggleDropdown('about')}
                      onMouseEnter={() => {
                        setHoveredNav('about');
                        setActiveDropdown('about');
                      }}
                      onMouseLeave={() => setHoveredNav(null)}
                    >
                      {/* Animated Background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                      
                      {/* Animated Underline */}
                      <span className="relative">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full"></span>
                      </span>
                      
                      <FaChevronDown 
                        size={12} 
                        className="ml-2 transition-transform duration-500 group-hover:rotate-180 group-hover:scale-110" 
                      />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="relative px-5 py-3 text-gray-700 font-medium rounded-xl transition-all duration-500 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 group overflow-hidden"
                      onMouseEnter={() => setHoveredNav(item.path)}
                      onMouseLeave={() => setHoveredNav(null)}
                    >
                      {/* Animated Background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                      
                      {/* Animated Underline */}
                      <span className="relative">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full"></span>
                      </span>
                      
                      {/* Hover Dot */}
                      <div className="absolute top-1/2 -right-2 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-150"></div>
                    </Link>
                  )}

                  {/* Enhanced Dropdown */}
                  {item.dropdown && activeDropdown === 'about' && (
                    <div 
                      className="absolute top-full left-0 mt-1 w-64 bg-white shadow-2xl rounded-2xl py-4 z-50 border border-blue-100 backdrop-blur-lg bg-white/95"
                      onMouseEnter={() => setActiveDropdown('about')}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {aboutDropdownItems.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.path}
                          to={dropdownItem.path}
                          className="flex items-center px-6 py-3 text-gray-600 hover:text-blue-600 transition-all duration-500 group relative overflow-hidden"
                        >
                          {/* Animated Background */}
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                          
                          {/* Animated Icon */}
                          <FaHeart className="text-blue-400 text-xs mr-4 transition-all duration-500 transform group-hover:scale-125 group-hover:rotate-12" />
                          
                          {/* Text with Slide Effect */}
                          <span className="transition-transform duration-500 group-hover:translate-x-3">
                            {dropdownItem.label}
                          </span>
                          
                          {/* Right Arrow */}
                          <FaChevronDown 
                            size={10} 
                            className="ml-auto text-blue-300 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -rotate-90" 
                          />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Enhanced Donate Button */}
              
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 hover:shadow-md"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden bg-white border-t border-blue-100 py-4">
              <nav className="flex flex-col space-y-2 px-4">
                {navItems.map((item) => (
                  <div key={item.path}>
                    {item.dropdown ? (
                      <>
                        <button
                          className="flex items-center justify-between w-full px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                          onClick={() => toggleDropdown('about-mobile')}
                        >
                          <span>{item.label}</span>
                          <FaChevronDown
                            size={14}
                            className={`transition-transform duration-300 ${activeDropdown === 'about-mobile' ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {activeDropdown === 'about-mobile' && (
                          <div className="pl-6 mt-2 space-y-1 bg-blue-50 rounded-lg py-2">
                            {aboutDropdownItems.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                className="flex items-center px-4 py-2 text-gray-600 hover:text-blue-600 transition-all duration-300"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <FaHeart className="text-blue-400 text-xs mr-3" />
                                {dropdownItem.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 border-l-4 border-transparent hover:border-blue-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}

                {/* Mobile Donate Button */}
              
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;