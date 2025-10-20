import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  HiChevronLeft, 
  HiChevronRight,
  HiOutlineHeart,
  HiHeart,
  HiShare
} from "react-icons/hi2";
import { BsPlayCircle, BsPauseCircle } from "react-icons/bs";

// Import images
import img1 from "../assets/r1.jpg";
import img2 from "../assets/r2.jpg";
import img3 from "../assets/r3.jpg";
import img4 from "../assets/r4.jpg";
import img5 from "../assets/r5.jpg";
import img6 from "../assets/r6.jpg";
import img7 from "../assets/r7.jpg";
import img8 from "../assets/r8.jpg";
import img9 from "../assets/r9.jpg";
import img10 from "../assets/r10.jpg";
import img11 from "../assets/r11.jpg";
import img12 from "../assets/r12.jpg";

const cardData = [
  { id: 1, title: "Women Empowerment", description: "Supporting women through advocacy and education.", image: img1, category: "Advocacy", gradient: "from-purple-500 to-pink-500" },
  { id: 2, title: "Community Development", description: "Helping communities grow stronger together.", image: img2, category: "Community", gradient: "from-blue-500 to-cyan-500" },
  { id: 3, title: "Education Program", description: "Promoting learning and leadership for young women.", image: img3, category: "Education", gradient: "from-green-500 to-emerald-500" },
  { id: 4, title: "Health Initiatives", description: "Improving access to quality healthcare services.", image: img4, category: "Health", gradient: "from-red-500 to-orange-500" },
  { id: 5, title: "Partnership & Growth", description: "Collaborating for a sustainable future.", image: img5, category: "Partnership", gradient: "from-indigo-500 to-purple-500" },
  { id: 6, title: "Leadership Training", description: "Empowering the next generation of women leaders.", image: img6, category: "Leadership", gradient: "from-yellow-500 to-amber-500" },
  { id: 7, title: "More Initiatives", description: "Expanding our reach and impact.", image: img7, category: "Growth", gradient: "from-pink-500 to-rose-500" },
  { id: 8, title: "Global Outreach", description: "Connecting with communities worldwide.", image: img8, category: "Global", gradient: "from-cyan-500 to-blue-500" },
  { id: 9, title: "Sustainable Projects", description: "Building a better tomorrow for all.", image: img9, category: "Sustainability", gradient: "from-emerald-500 to-green-500" },
  { id: 10, title: "Economic Growth", description: "Fostering financial independence for women.", image: img10, category: "Economic", gradient: "from-amber-500 to-yellow-500" },
  { id: 11, title: "Social Justice", description: "Advocating for equality and human rights.", image: img11, category: "Justice", gradient: "from-violet-500 to-purple-500" },
  { id: 12, title: "Innovation Hub", description: "Driving innovation and creativity for change.", image: img12, category: "Innovation", gradient: "from-sky-500 to-blue-500" },
];

const Womencard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(5);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [likedCards, setLikedCards] = useState(new Set());

  // Adjust number of cards based on screen width
  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 480) setCardsToShow(1);
      else if (w < 768) setCardsToShow(2);
      else if (w < 1024) setCardsToShow(3);
      else if (w < 1280) setCardsToShow(4);
      else setCardsToShow(5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto play carousel
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(interval);
  }, [currentIndex, cardsToShow, isAutoPlaying, isHovered]);

  const handlePrev = () => {
    setCurrentIndex(currentIndex <= 0 ? cardData.length - cardsToShow : currentIndex - 1);
  };

  const handleNext = () => {
    setCurrentIndex(currentIndex >= cardData.length - cardsToShow ? 0 : currentIndex + 1);
  };

  const toggleLike = (cardId) => {
    setLikedCards(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(cardId)) newLiked.delete(cardId);
      else newLiked.add(cardId);
      return newLiked;
    });
  };

  const translateXValue = -currentIndex * (100 / cardsToShow);

  return (
    <div className="relative w-full max-w-8xl mx-auto py-20 px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-6">
          Our Focus Areas
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Empowering communities through innovative programs and sustainable initiatives that create lasting impact
        </p>
      </motion.div>

      {/* Carousel */}
      <div 
        className="relative overflow-hidden px-2 sm:px-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Control Buttons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-purple-700 font-semibold"
          >
            {isAutoPlaying ? <BsPauseCircle className="text-xl" /> : <BsPlayCircle className="text-xl" />}
            {isAutoPlaying ? "Pause" : "Play"}
          </button>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 bg-white/70 backdrop-blur-sm rounded-full shadow hover:scale-110 transition"
        >
          <HiChevronLeft className="text-2xl sm:text-3xl text-purple-700" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 bg-white/70 backdrop-blur-sm rounded-full shadow hover:scale-110 transition"
        >
          <HiChevronRight className="text-2xl sm:text-3xl text-purple-700" />
        </button>

        {/* Cards */}
        <motion.div
          className="flex transition-transform duration-500"
          style={{
            transform: `translateX(${translateXValue}%)`,
            width: `${(cardData.length * 100) / cardsToShow}%`,
          }}
        >
          {cardData.map((card) => (
            <div 
              key={card.id} 
              className={`flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-2`}
            >
              <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-500 h-full flex flex-col">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-10`} />
                  <div className="absolute top-2 left-2 sm:top-4 sm:left-4">
                    <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs sm:text-sm font-bold text-gray-700 uppercase tracking-wide">
                      {card.category}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2 sm:top-4 sm:right-4 flex flex-col gap-2">
                    <button onClick={() => toggleLike(card.id)} className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:scale-110 transition">
                      {likedCards.has(card.id) ? <HiHeart className="w-4 h-4 text-red-500" /> : <HiOutlineHeart className="w-4 h-4 text-gray-600 hover:text-red-500" />}
                    </button>
                    <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:scale-110 transition">
                      <HiShare className="w-4 h-4 text-gray-600 hover:text-blue-500" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg sm:text-xl text-gray-800 mb-2 line-clamp-2">{card.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 flex-1">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: cardData.length - cardsToShow + 1 }).map((_, index) => (
            <button key={index} onClick={() => setCurrentIndex(index)} className="w-3 h-3 rounded-full transition-all duration-300" style={{ backgroundColor: index === currentIndex ? "#a855f7" : "#d1d5db" }}></button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Womencard;
