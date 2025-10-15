import React from "react";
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
  FaUsers
} from "react-icons/fa";

function Footer() {
  return (
       <footer
      className="w-full text-white py-10 px-4 sm:px-6 
      bg-animated-footer bg-[length:240%_240%] animate-gradientShift mt-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              {/* <FaPhone className="text-green-400" /> */}
              Contact Information
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaPhone className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Phone Numbers</p>
                  <p className="text-sm text-gray-200">+251 11 123 4567</p>
                  <p className="text-sm text-gray-200">+251 91 234 5678</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <FaEnvelope className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Email Address</p>
                  <p className="text-sm text-gray-200">info@ethiopianwomensfederation.org</p>
                  <p className="text-sm text-gray-200">contact@ethiopianwomensfederation.org</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Office Address</p>
                  <p className="text-sm text-gray-200">Addis Ababa, Ethiopia</p>
                  <p className="text-sm text-gray-200">P.O. Box 12345</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              {/* <FaUsers className="text-green-400" /> */}
              Quick Links
            </h4>
            <div className="grid grid-flow-row gap-3">
              <Link to="/about" className="hover:text-green-300 transition-colors duration-300 text-gray-200 hover:translate-x-2 transform transition-transform">
                About Our Federation
              </Link>
              <Link to="/programs" className="hover:text-green-300 transition-colors duration-300 text-gray-200 hover:translate-x-2 transform transition-transform">
                Programs & Initiatives
              </Link>
              <Link to="/news" className="hover:text-green-300 transition-colors duration-300 text-gray-200 hover:translate-x-2 transform transition-transform">
                News & Events
              </Link>
              <Link to="/resources" className="hover:text-green-300 transition-colors duration-300 text-gray-200 hover:translate-x-2 transform transition-transform">
                Resources
              </Link>
              <Link to="/contact" className="hover:text-green-300 transition-colors duration-300 text-gray-200 hover:translate-x-2 transform transition-transform">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Our Programs */}
          <div>
            <h4 className="font-semibold text-xl mb-6 flex items-center gap-2">
              <FaHandsHelping className="text-green-400" />
              Our Programs
            </h4>
            <div className="space-y-3">
              <p className="text-gray-200 hover:text-green-300 transition-colors duration-300 cursor-pointer">
                Women's Economic Empowerment
              </p>
              <p className="text-gray-200 hover:text-green-300 transition-colors duration-300 cursor-pointer">
                Leadership Development
              </p>
              <p className="text-gray-200 hover:text-green-300 transition-colors duration-300 cursor-pointer">
                Health & Well-being
              </p>
              <p className="text-gray-200 hover:text-green-300 transition-colors duration-300 cursor-pointer">
                Education & Training
              </p>
              <p className="text-gray-200 hover:text-green-300 transition-colors duration-300 cursor-pointer">
                Legal Aid & Support
              </p>
            </div>
          </div>

          {/* Connect With Us */}
          <div>
            <h4 className="font-semibold text-xl mb-6">Connect With Us</h4>
            
            {/* Social Media */}
            <div className="mb-6">
              <p className="text-gray-200 mb-4">Follow our journey</p>
              <div className="flex gap-4">
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-green-500 transition-all duration-300 transform hover:scale-110">
                  <FaFacebook size={20} />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-blue-400 transition-all duration-300 transform hover:scale-110">
                  <FaTwitter size={20} />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-pink-500 transition-all duration-300 transform hover:scale-110">
                  <FaInstagram size={20} />
                </a>
                <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-red-500 transition-all duration-300 transform hover:scale-110">
                  <FaYoutube size={20} />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-white/10 rounded-lg p-4">
              <p className="font-semibold mb-2">Stay Updated</p>
              <p className="text-sm text-gray-200 mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-3 py-2 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Donate CTA */}
            <div className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-center">
              <FaHeart className="mx-auto mb-2 text-white" />
              <p className="font-semibold mb-2">Support Our Mission</p>
              <Link 
                to="/donate" 
                className="inline-block bg-white text-blue-600 px-6 py-2 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors duration-300"
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col lg:flex-row justify-between items-center">
          <div className="flex items-center gap-4 mb-4 lg:mb-0">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              EWF
            </div>
            <div>
              <p className="font-semibold">Ethiopian Women's Federation</p>
              <p className="text-sm text-gray-300">Empowering Women, Building Nation</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 text-center sm:text-left">
            <div className="flex gap-6">
              <Link to="/privacy" className="text-gray-300 hover:text-green-300 transition-colors duration-300 text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-300 hover:text-green-300 transition-colors duration-300 text-sm">
                Terms of Service
              </Link>
              <Link to="/accessibility" className="text-gray-300 hover:text-green-300 transition-colors duration-300 text-sm">
                Accessibility
              </Link>
            </div>
            <div className="text-gray-300 text-sm">
              © {new Date().getFullYear()} Ethiopian Women's Federation. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;