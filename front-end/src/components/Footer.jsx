import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHandsHelping,
  FaHeart,
  FaArrowUp
} from "react-icons/fa";
import logo from '../assets/UP_LOGO.png';

function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Show button after scrolling down 300px
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full text-white py-12 px-4 sm:px-6 bg-animated-footer bg-[length:240%_240%] animate-gradientShift mt-12 relative">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About Section */}
          <div>
            <div className="flex items-center gap-4 mb-6 group">
              {/* Logo with Beautiful Styling */}
              <div className="w-16 h-16 rounded-full bg-white p-2 shadow-2xl border-4 border-white/20 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3 overflow-hidden">
                <img
                  src={logo}
                  alt="Ethiopian Women's Federation Logo"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white group-hover:text-green-300 transition-colors duration-300">
                  የኢትዮጵያ ሴቶች ፌዴሬሽን
                </h3>
                <p className="text-sm text-gray-200 group-hover:text-green-200 transition-colors duration-300">
                  Ethiopian Women's Federation
                </p>
              </div>
            </div>
            
            <p className="text-gray-200 text-sm leading-relaxed mb-4">
              Empowering women across Ethiopia through education, economic opportunities, and leadership development. 
              Building a stronger nation together.
            </p>
            
            {/* Mission Statement */}
            <div className="bg-white/5 rounded-lg p-4 border-l-4 border-green-400">
              <p className="text-sm text-gray-200 italic">
                "Empowering Women, Building Nation"
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-xl mb-6">Quick Links</h4>
            <div className="grid grid-cols-1 gap-3">
              <Link to="/about" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                About Our Federation
              </Link>
              <Link to="/programs" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Programs & Initiatives
              </Link>
              <Link to="/news-events" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                News & Events
              </Link>
              <Link to="/development" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Development
              </Link>
              <Link to="/contact" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Contact Us
              </Link>
            </div>
          </div>

          {/* Our Programs */}
          <div>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              <FaHandsHelping className="text-green-400" /> Our Programs
            </h4>
            <div className="space-y-3">
              <Link to="/programs/economic-empowerment" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Women's Economic Empowerment
              </Link>
              <Link to="/programs/leadership-development" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Leadership Development
              </Link>
              <Link to="/programs/health-wellbeing" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Health & Well-being
              </Link>
              <Link to="/programs/education-training" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Education & Training
              </Link>
              <Link to="/programs/legal-aid" className="text-gray-200 hover:text-green-300 transition-all duration-300 transform hover:translate-x-2 flex items-center group">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                Legal Aid & Support
              </Link>
            </div>
          </div>

          {/* Connect With Us */}
          <div>
            <h4 className="font-semibold text-xl mb-6">Connect With Us</h4>
            {/* Social Media */}
            <div className="mb-6">
              <p className="text-gray-200 mb-4">Follow us on social media:</p>
              <div className="flex gap-3 flex-wrap">
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-green-500 transition-all duration-300 transform hover:scale-110 hover:rotate-3 group">
                  <FaFacebook size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-blue-400 transition-all duration-300 transform hover:scale-110 hover:-rotate-3 group">
                  <FaTwitter size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pink-500 transition-all duration-300 transform hover:scale-110 hover:rotate-3 group">
                  <FaInstagram size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-500 transition-all duration-300 transform hover:scale-110 hover:-rotate-3 group">
                  <FaYoutube size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 group">
                <FaEnvelope className="text-green-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-gray-200 group-hover:text-green-300 transition-colors duration-300">
                  info@ethiopianwomensfederation.org
                </span>
              </div>
              <div className="flex items-center gap-2 group">
                <FaPhone className="text-green-400 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-sm text-gray-200 group-hover:text-green-300 transition-colors duration-300">
                  +251 11 123 4567
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col lg:flex-row justify-between items-center">
          {/* Organization Info */}
          <div className="flex items-center gap-4 mb-4 lg:mb-0">
            {/* Small Logo */}
            <div className="w-12 h-12 rounded-full bg-white p-1 shadow-lg border-2 border-white/20 overflow-hidden">
              <img
                src={logo}
                alt="EWF Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div>
              <p className="font-semibold">Ethiopian Women's Federation</p>
              <p className="text-sm text-gray-200">Empowering Women, Building Nation</p>
            </div>
          </div>
          
          {/* Links and Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex gap-6">
              <Link to="/privacy" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Privacy Policy</Link>
              <Link to="/terms" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Terms of Service</Link>
              <Link to="/accessibility" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Accessibility</Link>
            </div>
            <div className="text-gray-200 text-sm flex items-center gap-2">
              <span>© {new Date().getFullYear()} Ethiopian Women's Federation. All rights reserved.</span>
              <FaHeart className="text-red-400 animate-pulse text-xs" />
            </div>
          </div>
        </div>

        {/* Enhanced Back to Top Button */}
        {showTopBtn && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-4 bg-green-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 z-50 group"
            title="Back to Top"
          >
            <FaArrowUp 
              size={20} 
              className="group-hover:-translate-y-1 transition-transform duration-300" 
            />
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-ping"></div>
          </button>
        )}
      </div>
    </footer>
  );
}

export default Footer;