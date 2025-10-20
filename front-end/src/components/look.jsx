import React, { useState } from "react";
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
  FaUserCog,
  FaChartLine,
  FaHandsHelping,
  FaHeart,
  FaBook,
  FaUsers,
  FaPeace,
  FaGlobe,
  FaBriefcase,
} from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDesktopDropdown, setActiveDesktopDropdown] = useState(null);
  const [activeMobileKey, setActiveMobileKey] = useState(null);

  // ✅ Updated Menu Structure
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
            { path: "/mission", label: "Mission" },
            { path: "/Vision", label: "Vision" },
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
            { path: "/organization-assessment", label: "OrganizationalAssessment" },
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
      label: "Economic Empowerment",
      key: "empowerment",
      dropdown: true,
      icon: FaBriefcase,
      items: [
        { path: "/training-opportunities", label: "Training Opportunities" },
        { path: "/success-stories", label: "Success Stories" },
        { path: "/consulting-guidance", label: "Consulting & Guidance" },
        { path: "/peace-building", label: "Peace Building" },
        { path: "/media-advocacy", label: "Media & Advocacy Corner" },
        { path: "/peace-education", label: "Peace Education Resource Center" },
      ],
    },
    {
      label: "News & Events",
      key: "news",
      dropdown: true,
      icon: FaBook,
      items: [
        { path: "/news", label: "News" },
        { path: "/events", label: "Events" },
        { path: "/milestones", label: "Milestones" },
      ],
    },
    { path: "/admin", label: "Admin", icon: FaUserCog },
  ];

  const toggleMobile = (key) =>
    setActiveMobileKey(activeMobileKey === key ? null : key);

  const closeAll = () => {
    setIsMenuOpen(false);
    setActiveDesktopDropdown(null);
    setActiveMobileKey(null);
  };

  // 🖥 Desktop dropdown logic
  const DesktopItem = ({ item }) => {
    const hasChildren = item.dropdown;
    if (!hasChildren) {
      return (
        <Link
          to={item.path}
          className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium text-sm transition"
        >
          {item.icon && <item.icon className="text-blue-600" />}
          {item.label}
        </Link>
      );
    }

    return (
      <div
        className="relative"
        onMouseEnter={() => setActiveDesktopDropdown(item.key)}
        onMouseLeave={() => setActiveDesktopDropdown(null)}
      >
        <button className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-blue-600 font-medium text-sm transition">
          {item.icon && <item.icon className="text-blue-600" />}
          {item.label}
          <FaChevronDown
            size={12}
            className={`transition-transform ${
              activeDesktopDropdown === item.key ? "rotate-180" : ""
            }`}
          />
        </button>

        {activeDesktopDropdown === item.key && (
          <div className="absolute top-full left-0 mt-2 bg-white shadow-2xl rounded-lg py-2 border border-gray-100 min-w-[250px] z-50">
            {item.items.map((sub, i) =>
              sub.dropdown ? (
                <div key={i} className="relative group">
                  <div className="flex justify-between items-center px-4 py-2.5 text-gray-700 hover:bg-blue-50 cursor-pointer">
                    {sub.label}
                    <FaChevronDown size={10} className="group-hover:rotate-180 transition-transform" />
                  </div>
                  <div className="hidden group-hover:block absolute left-full top-0 mt-0 bg-white shadow-lg rounded-lg border border-gray-100 w-56">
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
        )}
      </div>
    );
  };

  // 📱 Mobile dropdown logic
  const MobileItem = ({ item }) => {
    const key = item.key || item.label;
    if (!item.dropdown) {
      return (
        <Link
          to={item.path}
          className="block px-5 py-3 text-gray-700 font-medium hover:bg-blue-50"
          onClick={closeAll}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <div>
        <button
          className="flex items-center justify-between w-full px-5 py-3 text-gray-700 font-medium hover:bg-blue-50"
          onClick={() => toggleMobile(key)}
        >
          <span>{item.label}</span>
          <FaChevronDown
            size={12}
            className={`transition-transform ${
              activeMobileKey === key ? "rotate-180" : ""
            }`}
          />
        </button>

        {activeMobileKey === key && (
          <div className="bg-gray-50 border-l border-blue-200">
            {item.items.map((sub, i) =>
              sub.dropdown ? (
                <MobileItem key={i} item={sub} />
              ) : (
                <Link
                  key={sub.path}
                  to={sub.path}
                  className="block px-8 py-2.5 text-gray-600 hover:bg-blue-100 text-sm"
                  onClick={closeAll}
                >
                  {sub.label}
                </Link>
              )
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* 🌐 Top Bar */}
      <div className="bg-blue-800 text-white text-sm">
        <div className="max-w-8xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <FaEnvelope size={14} /> info@ewf.org
            </span>
            <span className="flex items-center gap-2">
              <FaPhone size={14} /> +251 11 123 4567
            </span>
          </div>
          <div className="flex items-center gap-3">
            <FaFacebook className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* 🧭 Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-8xl mx-auto px-4 flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="h-10 sm:h-12 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <DesktopItem key={item.key || item.path} item={item} />
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-gray-700 p-2 rounded-md hover:bg-blue-50"
            onClick={() => setIsMenuOpen((v) => !v)}
          >
            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t shadow-inner">
            {nav.map((item) => (
              <MobileItem key={item.key || item.path} item={item} />
            ))}
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
//////////////////////////////////

// import React, { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { 
//   HiChevronLeft, 
//   HiChevronRight,
//   HiOutlineHeart,
//   HiHeart,
//   HiShare
// } from "react-icons/hi2";
// import { 
//   BsDot, 
//   BsArrowRightShort,
//   BsPlayCircle,
//   BsPauseCircle
// } from "react-icons/bs";
// import { FiExternalLink } from "react-icons/fi";

// // IMPORT ALL YOUR IMAGES FIRST
// import imgone from "../assets/r1.jpg";
// import img2 from "../assets/r2.jpg";
// import img3 from "../assets/r3.jpg";
// import img4 from "../assets/r4.jpg";
// import img5 from "../assets/r5.jpg";
// import img6 from "../assets/r6.jpg";
// import img7 from "../assets/r7.jpg";
// import img8 from "../assets/r8.jpg";
// import img9 from "../assets/r9.jpg";
// import img10 from "../assets/r10.jpg";
// import img11 from "../assets/r11.jpg";
// import img12 from "../assets/r12.jpg";

// const cardData = [
//   { 
//     id: 1, 
//     title: "Women Empowerment", 
//     description: "Supporting women through advocacy and education.", 
//     image: imgone, // Now this variable is defined
//     category: "Advocacy",
//     gradient: "from-purple-500 to-pink-500"
//   },
//   { 
//     id: 2, 
//     title: "Community Development", 
//     description: "Helping communities grow stronger together.", 
//     image: img2, // Now this variable is defined
//     category: "Community",
//     gradient: "from-blue-500 to-cyan-500"
//   },
//   { 
//     id: 3, 
//     title: "Education Program", 
//     description: "Promoting learning and leadership for young women.", 
//     image: img3, // Now this variable is defined
//     category: "Education",
//     gradient: "from-green-500 to-emerald-500"
//   },
//   { 
//     id: 4, 
//     title: "Health Initiatives", 
//     description: "Improving access to quality healthcare services.", 
//     image: img4, // Now this variable is defined
//     category: "Health",
//     gradient: "from-red-500 to-orange-500"
//   },
//   { 
//     id: 5, 
//     title: "Partnership & Growth", 
//     description: "Collaborating for a sustainable future.", 
//     image: img5, // Now this variable is defined
//     category: "Partnership",
//     gradient: "from-indigo-500 to-purple-500"
//   },
//   { 
//     id: 6, 
//     title: "Leadership Training", 
//     description: "Empowering the next generation of women leaders.", 
//     image: img6, // Now this variable is defined
//     category: "Leadership",
//     gradient: "from-yellow-500 to-amber-500"
//   },
//   { 
//     id: 7, 
//     title: "More Initiatives", 
//     description: "Expanding our reach and impact.", 
//     image: img7, // Now this variable is defined
//     category: "Growth",
//     gradient: "from-pink-500 to-rose-500"
//   },
//   { 
//     id: 8, 
//     title: "Global Outreach", 
//     description: "Connecting with communities worldwide.", 
//     image: img8, // Now this variable is defined
//     category: "Global",
//     gradient: "from-cyan-500 to-blue-500"
//   },
//   { 
//     id: 9, 
//     title: "Sustainable Projects", 
//     description: "Building a better tomorrow for all.", 
//     image: img9, // Now this variable is defined
//     category: "Sustainability",
//     gradient: "from-emerald-500 to-green-500"
//   },
//   { 
//     id: 10, 
//     title: "Economic Growth", 
//     description: "Fostering financial independence for women.", 
//     image: img10, // Now this variable is defined
//     category: "Economic",
//     gradient: "from-amber-500 to-yellow-500"
//   },
//   { 
//     id: 11, 
//     title: "Social Justice", 
//     description: "Advocating for equality and human rights.", 
//     image: img11, // Now this variable is defined
//     category: "Justice",
//     gradient: "from-violet-500 to-purple-500"
//   },
//   { 
//     id: 12, 
//     title: "Innovation Hub", 
//     description: "Driving innovation and creativity for change.", 
//     image: img12, // Now this variable is defined
//     category: "Innovation",
//     gradient: "from-sky-500 to-blue-500"
//   },
// ];

// // ... rest of your component code remains the same
// const Womencard = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [cardsToShow, setCardsToShow] = useState(5);
//   const [isAutoPlaying, setIsAutoPlaying] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);
//   const [likedCards, setLikedCards] = useState(new Set());

//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth < 640) setCardsToShow(1);
//       else if (window.innerWidth < 768) setCardsToShow(2);
//       else if (window.innerWidth < 1024) setCardsToShow(3);
//       else if (window.innerWidth < 1280) setCardsToShow(4);
//       else setCardsToShow(5);
//     };
    
//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   useEffect(() => {
//     if (!isAutoPlaying || isHovered) return;

//     const interval = setInterval(handleNext, 4000);
//     return () => clearInterval(interval);
//   }, [currentIndex, cardsToShow, isAutoPlaying, isHovered]);

//   const handlePrev = () => {
//     setCurrentIndex(currentIndex <= 0 ? cardData.length - cardsToShow : currentIndex - 1);
//   };

//   const handleNext = () => {
//     setCurrentIndex(currentIndex >= cardData.length - cardsToShow ? 0 : currentIndex + 1);
//   };

//   const toggleLike = (cardId) => {
//     setLikedCards(prev => {
//       const newLiked = new Set(prev);
//       if (newLiked.has(cardId)) {
//         newLiked.delete(cardId);
//       } else {
//         newLiked.add(cardId);
//       }
//       return newLiked;
//     });
//   };

//   const translateXValue = -currentIndex * (100 / cardsToShow);

//   return (
//     <div className="relative w-full max-w-8xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
      
//       {/* Enhanced Header Section */}
//       <motion.div 
//         className="text-center mb-16"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//       >
//         <h2 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-6">
//           Our Focus Areas
//         </h2>
//         <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//           Empowering communities through innovative programs and sustainable initiatives that create lasting impact
//         </p>
//       </motion.div>

//       {/* Carousel Container */}
//       <div 
//         className="relative"
//         onMouseEnter={() => setIsHovered(true)}
//         onMouseLeave={() => setIsHovered(false)}
//       >
//         {/* Control Buttons */}
//         <div className="flex items-center justify-center gap-4 mb-8">
//           <button
//             onClick={() => setIsAutoPlaying(!isAutoPlaying)}
//             className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-purple-700 font-semibold"
//           >
//             {isAutoPlaying ? <BsPauseCircle className="text-xl" /> : <BsPlayCircle className="text-xl" />}
//             {isAutoPlaying ? "Pause" : "Play"}
//           </button>
//         </div>

//         {/* Navigation Arrows */}
//         <button
//           onClick={handlePrev}
//           className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 group border border-white/20"
//         >
//           <HiChevronLeft className="text-3xl text-purple-700 group-hover:text-purple-900 transition-colors" />
//         </button>

//         <button
//           onClick={handleNext}
//           className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl hover:bg-white hover:scale-110 transition-all duration-300 group border border-white/20"
//         >
//           <HiChevronRight className="text-3xl text-purple-700 group-hover:text-purple-900 transition-colors" />
//         </button>

//         {/* Gradient Overlays */}
//         <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
//         <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

//         {/* Cards Container */}
//         <div className="overflow-hidden px-12">
//           <motion.div
//             className="flex"
//             style={{
//               transform: `translateX(${translateXValue}%)`,
//               width: `${cardData.length * (100 / cardsToShow)}%`,
//             }}
//             transition={{ type: "spring", stiffness: 300, damping: 30 }}
//           >
//             {cardData.map((card, index) => (
//               <motion.div
//                 key={card.id}
//                 className="p-3 flex-shrink-0"
//                 style={{ width: `${100 / cardsToShow}%` }}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//               >
//                 <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group border border-gray-100 h-full flex flex-col">
                  
//                   {/* Image Section */}
//                   <div className="relative overflow-hidden">
//                     <img
//                       src={card.image}
//                       alt={card.title}
//                       className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
//                     />
                    
//                     {/* Gradient Overlay */}
//                     <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    
//                     {/* Category Badge */}
//                     <div className="absolute top-4 left-4">
//                       <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-gray-700 uppercase tracking-wide">
//                         {card.category}
//                       </span>
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
//                       <button 
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           toggleLike(card.id);
//                         }}
//                         className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 hover:scale-110"
//                       >
//                         {likedCards.has(card.id) ? (
//                           <HiHeart className="w-4 h-4 text-red-500" />
//                         ) : (
//                           <HiOutlineHeart className="w-4 h-4 text-gray-600 hover:text-red-500" />
//                         )}
//                       </button>
//                       <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 hover:scale-110">
//                         <HiShare className="w-4 h-4 text-gray-600 hover:text-blue-500" />
//                       </button>
//                     </div>
//                   </div>

//                   {/* Content Section */}
//                   <div className="p-6 flex-1 flex flex-col">
//                     <h3 className="font-bold text-xl text-gray-800 mb-3 group-hover:text-purple-700 transition-colors duration-300 line-clamp-2">
//                       {card.title}
//                     </h3>
//                     <p className="text-gray-600 text-sm mb-6 flex-1 leading-relaxed">
//                       {card.description}
//                     </p>
                    
//                     {/* CTA Button */}
//                     <button className="group/btn flex items-center justify-between w-full p-4 bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 rounded-2xl transition-all duration-300 border border-purple-100">
//                       <span className="text-sm font-semibold text-purple-700 group-hover/btn:text-purple-900 transition-colors">
//                         Learn More
//                       </span>
//                       <div className="flex items-center gap-2">
//                         <FiExternalLink className="w-4 h-4 text-purple-600 group-hover/btn:scale-110 transition-transform" />
//                         <BsArrowRightShort className="w-5 h-5 text-purple-600 group-hover/btn:translate-x-1 transition-transform" />
//                       </div>
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Enhanced Pagination */}
//         <div className="flex justify-center items-center gap-2 mt-12">
//           {Array.from({ length: cardData.length - cardsToShow + 1 }).map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentIndex(index)}
//               className="group focus:outline-none transition-all duration-300"
//             >
//               <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 index === currentIndex 
//                   ? 'bg-gradient-to-r from-purple-600 to-pink-600 scale-125' 
//                   : 'bg-gray-300 group-hover:bg-gray-400'
//               }`} />
//             </button>
//           ))}
//         </div>

//         {/* Progress Bar */}
//         <div className="w-full bg-gray-200 rounded-full h-1.5 mt-6 max-w-md mx-auto overflow-hidden">
//           <motion.div 
//             className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"
//             initial={{ width: "0%" }}
//             animate={{ width: `${((currentIndex + 1) / (cardData.length - cardsToShow + 1)) * 100}%` }}
//             transition={{ duration: 0.5, ease: "easeOut" }}
//           />
//         </div>
//       </div>

//       {/* Stats Section */}
//       <motion.div 
//         className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6, delay: 0.4 }}
//       >
//         {[
//           { number: "50+", label: "Active Projects", color: "from-purple-500 to-pink-500" },
//           { number: "25k+", label: "Women Empowered", color: "from-blue-500 to-cyan-500" },
//           { number: "15+", label: "Countries", color: "from-green-500 to-emerald-500" },
//           { number: "100+", label: "Global Partners", color: "from-orange-500 to-red-500" }
//         ].map((stat, index) => (
//           <div key={index} className="text-center p-6 bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
//             <div className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
//               {stat.number}
//             </div>
//             <div className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{stat.label}</div>
//           </div>
//         ))}
//       </motion.div>
//     </div>
//   );
// };

// export default Womencard;
