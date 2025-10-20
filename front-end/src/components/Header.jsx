import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/newlogo.png";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaEnvelope,
  FaPhone,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaUniversity,
  FaHandshake,
  FaChartLine,
  FaBook,
  FaBriefcase,
} from "react-icons/fa";

const nav = [
  {
    label: "Institutional Change",
    key: "institutional",
    dropdown: true,
    icon: FaUniversity,
    items: [
      {
        label: "About Us",
        key: "about",
        dropdown: true,
        items: [
          { path: "/about", label: "About" },
          { path: "/mission", label: "Mission" },
          { path: "/vision", label: "Vision" },
          { path: "/goal", label: "Goal" },
        ],
      },
      {
        label: "Transparency",
        key: "transparency",
        dropdown: true,
        items: [
          { path: "/annual-report", label: "Annual Report" },
          { path: "/audit-summary", label: "Audit Summary" },
          { path: "/performance", label: "Performance" },
          { path: "/organization-assessment", label: "Organization Assessment" },
          { path: "/structural-plan", label: "Structural Plan" },
        ],
      },
      {
        label: "Regional Members (14)",
        key: "regional",
        dropdown: true,
        items: [{ path: "/associations", label: "Associations" }],
      },
    ],
  },
  {
    label: "Resource Development",
    key: "resource-dev",
    dropdown: true,
    icon: FaChartLine,
    items: [
      {
        label: "Donations & Fundraising",
        key: "donations",
        dropdown: true,
        items: [
          { path: "/local-donors", label: "Local Donors" },
          { path: "/international-donors", label: "International Donors" },
        ],
      },
      { path: "/social-enterprise", label: "Social Enterprise" },
    ],
  },
  {
    label: "Economic Empowerment",
    key: "empowerment",
    dropdown: true,
    icon: FaBriefcase,
    items: [
      { path: "/training-opportunities", label: "Training Opportunities" },
      { path: "/success-stories", label: "Success Stories" },
      { path: "/consulting-guidance", label: "Consulting & Guidance" },
      { path: "/resource-library", label: "Resource Library" },
    ],
  },
  {
    label: "Milestones",
    key: "news",
    dropdown: true,
    icon: FaBook,
    items: [
      { path: "/news", label: "News" },
      { path: "/events", label: "Events" },
      { path: "/milestones", label: "Milestones" },
    ],
  },
  {
    label: "Partnership",
    key: "partnership",
    dropdown: true,
    icon: FaHandshake,
    items: [
      { path: "/partners", label: "Partners (MoU)" },
      {
        label: "Networking",
        key: "networking",
        dropdown: true,
        items: [
          { path: "/ongoing-opportunities", label: "Ongoing Opportunities" },
          { path: "/partnership-invitations", label: "Partnership Invitations" },
        ],
      },
    ],
  },
  {
    label: "Peace Building & Democracy",
    key: "peace-building",
    dropdown: true,
    icon: FaBook,
    items: [
      { path: "/peace-dialogue", label: "Peace & Dialogue" },
      { path: "/media-advocacy", label: "Media & Advocacy" },
      { path: "/peace-education", label: "Peace Education Resource Center" },
    ],
  },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDesktopDropdown, setActiveDesktopDropdown] = useState(null);
  // Removed activeMobileKey from here, as each MobileItem will manage its own.
  const headerRef = useRef(null);

  const closeAll = () => {
    setIsMenuOpen(false);
    setActiveDesktopDropdown(null);
    // No need to reset activeMobileKey here anymore
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMenuOpen) {
        closeAll();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target) &&
        activeDesktopDropdown
      ) {
        setActiveDesktopDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeDesktopDropdown]);

  const DesktopItem = ({ item }) => {
    const hasChildren = item.dropdown && item.items && item.items.length > 0;
    const [hoverTimeout, setHoverTimeout] = useState(null);

    const handleMouseEnter = () => {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      setActiveDesktopDropdown(item.key);
    };

    const handleMouseLeave = () => {
      const timeout = setTimeout(() => {
        setActiveDesktopDropdown(null);
      }, 250);
      setHoverTimeout(timeout);
    };

    const handleClick = () => {
      setActiveDesktopDropdown((prev) => (prev === item.key ? null : item.key));
    };

    if (!hasChildren) {
      return (
        <Link
          to={item.path}
          className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium text-sm transition"
          onClick={closeAll}
        >
          {item.icon && <item.icon className="text-blue-600" />}
          {item.label}
        </Link>
      );
    }

    return (
      <div
        className="relative"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <button
          className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium text-sm transition"
          onClick={handleClick}
          aria-expanded={activeDesktopDropdown === item.key ? "true" : "false"}
          aria-haspopup="true"
        >
          {item.icon && <item.icon className="text-blue-600" />}
          {item.label}
          <FaChevronDown
            size={12}
            className={`transition-transform duration-200 ${
              activeDesktopDropdown === item.key ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          className={`absolute top-full left-0 mt-2 bg-white border border-gray-100 rounded-lg shadow-2xl min-w-[250px] z-50 transform transition-all duration-300 ease-in-out origin-top ${
            activeDesktopDropdown === item.key
              ? "opacity-100 scale-100 visible"
              : "opacity-0 scale-95 invisible pointer-events-none"
          }`}
          style={{
            visibility: activeDesktopDropdown === item.key ? "visible" : "hidden",
          }}
        >
          {item.items.map((sub, i) =>
            sub.dropdown ? (
              <div key={i} className="relative group">
                <button className="flex justify-between items-center w-full px-4 py-2.5 text-gray-700 hover:bg-blue-50 cursor-pointer text-sm">
                  {sub.label}
                  <FaChevronDown
                    size={10}
                    className="group-hover:rotate-180 transition-transform"
                  />
                </button>
                <div className="absolute left-full top-0 hidden group-hover:block bg-white shadow-lg rounded-lg border border-gray-100 w-56 transition-all duration-200">
                  {sub.items.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                      onClick={closeAll}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={sub.path}
                to={sub.path}
                className="block px-4 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 text-sm transition"
                onClick={closeAll}
              >
                {sub.label}
              </Link>
            )
          )}
        </div>
      </div>
    );
  };

  // 📱 Mobile dropdown logic with smooth expand animation
  const MobileItem = ({ item }) => {
    // Each MobileItem now manages its own active state
    const [isActive, setIsActive] = useState(false);
    const hasChildren = item.dropdown && item.items && item.items.length > 0;

    const toggleActive = () => {
      setIsActive((prev) => !prev);
    };

    if (!hasChildren) {
      return (
        <Link
          to={item.path}
          className="block px-5 py-3 text-gray-700 font-medium hover:bg-blue-50 transition"
          onClick={closeAll} // Close the entire mobile menu when a leaf link is clicked
        >
          {item.icon && <item.icon className="inline-block mr-2 text-blue-600" />}
          {item.label}
        </Link>
      );
    }

    return (
      <div className="overflow-hidden">
        <button
          className="flex items-center justify-between w-full px-5 py-3 text-gray-700 font-medium hover:bg-blue-50 transition"
          onClick={toggleActive} // Toggle this item's local active state
          aria-expanded={isActive ? "true" : "false"}
          aria-haspopup="true"
        >
          <span>
            {item.icon && <item.icon className="inline-block mr-2 text-blue-600" />}
            {item.label}
          </span>
          <FaChevronDown
            size={12}
            className={`transition-transform duration-200 ${
              isActive ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            isActive ? "max-h-[600px] bg-gray-50 border-l border-blue-200" : "max-h-0"
          }`}
        >
          {item.items.map((sub, i) =>
            sub.dropdown ? (
              // Recursively render MobileItem, which will also manage its own state
              <MobileItem key={i} item={sub} />
            ) : (
              <Link
                key={sub.path}
                to={sub.path}
                className="block px-8 py-2.5 text-gray-600 hover:bg-blue-100 text-sm"
                onClick={closeAll} // Close the entire mobile menu when a nested leaf link is clicked
              >
                {sub.label}
              </Link>
            )
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="bg-blue-800 text-white text-sm">
        <div className="max-w-9xl mx-auto px-4 py-2 flex justify-between items-center flex-wrap gap-y-2">
          <div className="flex gap-4 sm:gap-6 items-center">
            <span className="flex items-center gap-2">
              <FaEnvelope size={14} /> <a href="mailto:info@ewf.org" className="hover:underline">info@ewf.org</a>
            </span>
            <span className="flex items-center gap-2">
              <FaPhone size={14} /> <a href="tel:+251111234567" className="hover:underline">+251 11 123 4567</a>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-white cursor-pointer"><FaFacebook /></a>
            <a href="#" aria-label="Twitter" className="hover:text-white cursor-pointer"><FaTwitter /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white cursor-pointer"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <header ref={headerRef} className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-9xl mx-auto px-4 flex items-center justify-between py-3">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Organization Logo" className="h-10 sm:h-12 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <DesktopItem key={item.key || item.path || item.label} item={item} />
            ))}
          </nav>

          <button
            className="lg:hidden text-gray-700 p-2 rounded-md hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-controls="mobile-menu"
            aria-expanded={isMenuOpen ? "true" : "false"}
          >
            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden bg-white border-t shadow-inner transition-all duration-500 ease-in-out overflow-hidden ${
            isMenuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
          }`}
          style={{
            pointerEvents: isMenuOpen ? "auto" : "none",
            visibility: isMenuOpen ? "visible" : "hidden",
          }}
        >
          {nav.map((item) => (
            <MobileItem key={item.key || item.path || item.label} item={item} />
          ))}
        </div>
      </header>
    </>
  );
};

export default Header;