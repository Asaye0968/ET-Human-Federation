import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaHeart,
  FaArrowUp,
  FaHandsHelping,
} from "react-icons/fa";
import logo from '../assets/UP_LOGO.png';

const useScrollToTop = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return scrollToTop;
};

const ScrollLink = ({ to, children, className, ...props }) => {
  const scrollToTop = useScrollToTop();

  const handleClick = (e) => {
    if (to.startsWith('/') || to.startsWith('#')) {
      scrollToTop();
    }
  };

  return (
    <Link to={to} className={className} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
};

// Simplified Footer Navigation
const footerNav = [
  {
    label: "Institutional Change",
    items: [
      { path: "/about", label: "About" },
      { path: "/mission", label: "Mission" },
      { path: "/vision", label: "Vision" },
      { path: "/goal", label: "Goal" },
      
      { path: "/associations", label: "Associations" },
    ],
  },
  {
    label: "Resource Development",
    items: [
      { path: "/local-donors", label: "Local Donors" },
      { path: "/international-donors", label: "International Donors" },
      { path: "/social-enterprise", label: "Social Enterprise" },
    ],
  },
  {
    label: "Economic Empowerment",
    items: [
      { path: "/training-opportunities", label: "Training Opportunities" },
      { path: "/success-stories", label: "Success Stories" },
      { path: "/consulting-guidance", label: "Consulting & Guidance" },
      { path: "/resource-library", label: "Resource Library" },
    ],
  },
  {
    label: "Milestones",
    items: [
      { path: "/news", label: "News" },
      { path: "/events", label: "Events" },
      { path: "/milestones", label: "Milestones" },
    ],
  },
  {
    label: "Partnership",
    items: [
      { path: "/partners", label: "Partners (MoU)" },
      { path: "/ongoing-opportunities", label: "Ongoing Opportunities" },
      { path: "/partnership-invitations", label: "Partnership Invitations" },
    ],
  },
  {
    label: "Peace Building",
    items: [
      { path: "/peace-dialogue", label: "Peace & Dialogue" },
      { path: "/media-advocacy", label: "Media & Advocacy" },
      { path: "/peace-education", label: "Peace Education Resource Center" },
    ],
  },
];

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);
  const location = useLocation();
  const scrollToTop = useScrollToTop();

  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socialLinks = [
    { icon: <FaFacebook />, href: "#", bg: "bg-white/10 hover:bg-green-500", rotate: "hover:rotate-3" },
    { icon: <FaTwitter />, href: "#", bg: "bg-white/10 hover:bg-blue-400", rotate: "hover:-rotate-3" },
    { icon: <FaInstagram />, href: "#", bg: "bg-white/10 hover:bg-pink-500", rotate: "hover:rotate-3" },
    { icon: <FaYoutube />, href: "#", bg: "bg-white/10 hover:bg-red-500", rotate: "hover:-rotate-3" },
  ];

  return (
    <footer className="w-full text-white py-12 px-4 sm:px-6 bg-animated-footer bg-[length:240%_240%] animate-gradientShift relative">
      <div className="max-w-7xl mx-auto">

        {/* Grid Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-4 mb-6 group">
              <div className="w-16 h-16 rounded-full bg-white p-2 shadow-2xl border-4 border-white/20 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3 overflow-hidden">
                <img
                  src={logo}
                  alt="EWF Logo"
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
              Empowering women across Ethiopia through education, economic opportunities, and leadership development. Building a stronger nation together.
            </p>
          </div>

          {/* Footer Links */}
          {footerNav.map((section) => (
            <div key={section.label}>
              <h4 className="font-semibold text-xl mb-4">{section.label}</h4>
              <div className="flex flex-col gap-2">
                {section.items.map((link) => (
                  <ScrollLink
                    key={link.path}
                    to={link.path}
                    className="text-gray-200 hover:text-green-300 transition-all duration-300"
                  >
                    {link.label}
                  </ScrollLink>
                ))}
              </div>
            </div>
          ))}

          {/* Connect With Us */}
          <div>
            <h4 className="font-semibold text-xl mb-6">Connect With Us</h4>
            <p className="text-gray-200 mb-4">Follow us on social media:</p>
            <div className="flex gap-3 flex-wrap mb-6">
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  className={`p-3 rounded-full ${s.bg} transition-all duration-300 transform hover:scale-110 ${s.rotate} group flex items-center justify-center`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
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
          <div className="flex items-center gap-4 mb-4 lg:mb-0">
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

          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex gap-6">
              <ScrollLink to="/privacy" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Privacy Policy</ScrollLink>
              <ScrollLink to="/terms" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Terms of Service</ScrollLink>
              <ScrollLink to="/accessibility" className="text-gray-200 hover:text-green-300 transition-colors duration-300 text-sm">Accessibility</ScrollLink>
            </div>
            <div className="text-gray-200 text-sm flex items-center gap-2">
              <span>© {new Date().getFullYear()} Ethiopian Women's Federation. All rights reserved.</span>
              <FaHeart className="text-red-400 animate-pulse text-xs" />
            </div>
          </div>
        </div>

        {/* Back to Top */}
        {showTopBtn && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-4 bg-blue-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 z-50 group"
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
