import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
    { path: '/about', label: 'About Us', dropdown: true },
    { path: '/programs', label: 'Programs' },
    { path: '/news', label: 'News & Events' },
    { path: '/resources', label: 'Resources' },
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
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 shadow-lg sticky top-0 z-50 ">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          {/* Contact Info */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 mb-2 md:mb-0">
            <div className="flex items-center gap-2 group">
              <FaEnvelope className="text-blue-200 group-hover:text-white transition-colors duration-300 transform group-hover:scale-110" />
              <span className="group-hover:text-blue-100 transition-colors duration-300">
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
            {/* Social Icons */}
            <div className="flex gap-3">
              <Link 
                to="#" 
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:rotate-12 group"
              >
                <FaFacebook 
                  size={16} 
                  className="text-blue-200 group-hover:text-white transition-colors duration-300" 
                />
              </Link>
              <Link 
                to="#" 
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:-rotate-12 group"
              >
                <FaTwitter 
                  size={16} 
                  className="text-blue-200 group-hover:text-white transition-colors duration-300" 
                />
              </Link>
              <Link 
                to="#" 
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all duration-300 transform hover:scale-110 hover:rotate-12 group"
              >
                <FaInstagram 
                  size={16} 
                  className="text-blue-200 group-hover:text-white transition-colors duration-300" 
                />
              </Link>
            </div>
            
            {/* Language Selector */}
            <select className="bg-purple-500 hover:bg-purple-400 text-white border-none rounded-lg px-3 py-1 text-sm transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg">
              <option>English</option>
              <option>Amharic</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center space-x-4 group"
              onMouseEnter={() => setHoveredNav('logo')}
              onMouseLeave={() => setHoveredNav(null)}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-700 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-xl">
                EWF
              </div>
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                  Ethiopian Women's Federation
                </h1>
                <p className="text-sm text-gray-600 group-hover:text-green-500 transition-colors duration-300">
                  Empowering Women, Building Nation
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <div key={item.path} className="relative">
                  {item.dropdown ? (
                    <button 
                      className="flex items-center px-4 py-2 text-gray-700 font-medium rounded-lg transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md group"
                      onClick={() => toggleDropdown('about')}
                      onMouseEnter={() => {
                        setHoveredNav('about');
                        setActiveDropdown('about');
                      }}
                      onMouseLeave={() => setHoveredNav(null)}
                    >
                      <span className="relative">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                      </span>
                      <FaChevronDown 
                        size={12} 
                        className="ml-2 transition-transform duration-300 group-hover:rotate-180" 
                      />
                    </button>
                  ) : (
                    <Link
                      to={item.path}
                      className="relative px-4 py-2 text-gray-700 font-medium rounded-lg transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md group"
                      onMouseEnter={() => setHoveredNav(item.path)}
                      onMouseLeave={() => setHoveredNav(null)}
                    >
                      <span className="relative">
                        {item.label}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                      </span>
                    </Link>
                  )}

                  {/* About Dropdown */}
                  {item.dropdown && activeDropdown === 'about' && (
                    <div 
                      className="absolute top-full left-0 mt-2 w-56 bg-white shadow-2xl rounded-xl py-3 z-50 border border-green-100 animate-fadeIn"
                      onMouseEnter={() => setActiveDropdown('about')}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      {aboutDropdownItems.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.path}
                          to={dropdownItem.path}
                          className="flex items-center px-4 py-3 text-gray-600 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-600 transition-all duration-300 group border-l-4 border-transparent hover:border-green-400"
                        >
                          <FaHeart className="text-green-400 text-xs mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-125" />
                          <span className="group-hover:translate-x-2 transition-transform duration-300">
                            {dropdownItem.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Donate Button */}
              <Link 
                to="/donate" 
                className="ml-4 bg-gradient-to-r from-purple-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2 group"
                onMouseEnter={() => setHoveredNav('donate')}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <FaHeart className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300" />
                <span>Donate</span>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all duration-300 transform hover:scale-105 hover:shadow-md"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden bg-white border-t border-green-100 py-4 animate-slideDown">
              <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                  <div key={item.path}>
                    {item.dropdown ? (
                      <>
                        <button 
                          className="flex items-center justify-between w-full px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-green-50 hover:text-green-600 transition-all duration-300"
                          onClick={() => toggleDropdown('about-mobile')}
                        >
                          <span>{item.label}</span>
                          <FaChevronDown 
                            size={14} 
                            className={`transition-transform duration-300 ${activeDropdown === 'about-mobile' ? 'rotate-180' : ''}`} 
                          />
                        </button>
                        {activeDropdown === 'about-mobile' && (
                          <div className="pl-6 mt-2 space-y-1 bg-green-50 rounded-lg py-2 animate-fadeIn">
                            {aboutDropdownItems.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                className="flex items-center px-4 py-2 text-gray-600 hover:text-green-600 transition-all duration-300 group"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                <FaHeart className="text-green-400 text-xs mr-3 group-hover:scale-125 transition-transform duration-300" />
                                <span className="group-hover:translate-x-2 transition-transform duration-300">
                                  {dropdownItem.label}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-green-50 hover:text-green-600 transition-all duration-300 border-l-4 border-transparent hover:border-green-400"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
                
                {/* Mobile Donate Button */}
                <Link 
                  to="/donate" 
                  className="mx-4 mt-4 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 text-center flex items-center justify-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FaHeart className="animate-pulse" />
                  <span>Donate Now</span>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;