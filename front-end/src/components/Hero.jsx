import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import hero1 from "../assets/slideone.jpg";
import hero2 from "../assets/slide11.jpg";
import hero3 from "../assets/slidethree.jpg";
import heroIcon from "../assets/hero-icon.png";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: hero1,
      subtitle: "Our Mission",
      title: "Empowering Women to Lead Change",
      text: "The Federation is committed to promoting and protecting women's rights across Ethiopia — ensuring their active participation in social, economic, and political life.",
    },
    {
      image: hero2,
      subtitle: "Our Goal", 
      title: "Advancing Equality and Opportunity",
      text: "EWF contributes to national efforts aimed at securing the economic, social, and political empowerment of women, especially those in rural communities.",
    },
    {
      image: hero3,
      subtitle: "Our Vision",
      title: "A Nation Where Every Woman Thrives",
      text: "EWF envisions an Ethiopia where all women enjoy equal rights, inclusive growth, and the freedom to realize their full potential in a just and democratic society.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900" id="home">
      {/* Background Images with Gradient Overlay */}
      <div className="hero-slider absolute inset-0">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            className="absolute inset-0 w-full h-full"
            initial={false}
            animate={{
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1.1 : 1,
            }}
            transition={{
              opacity: { duration: 1.5, ease: "easeInOut" },
              scale: { duration: 10, ease: "linear" }
            }}
            style={{
              zIndex: index === currentSlide ? 2 : 1
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Enhanced Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 via-blue-900/60 to-indigo-900/80"></div>
            {/* Additional subtle gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen w-full px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="text-center text-white w-full max-w-6xl mx-auto"
          >
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-amber-300 mb-6 text-lg md:text-xl font-semibold tracking-widest uppercase text-shadow-sm"
            >
              {slides[currentSlide].subtitle}
            </motion.p>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 lg:mb-10 leading-tight font-forum text-shadow"
            >
              {slides[currentSlide].title}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-lg md:text-xl lg:text-2xl mb-8 lg:mb-12 max-w-4xl mx-auto leading-relaxed font-light text-shadow-sm"
            >
              {slides[currentSlide].text}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.a
                href="/history"
                className="bg-blue-500 hover:bg-blue-800 text-white px-8 py-4 lg:px-12 lg:py-5 rounded-full font-semibold text-lg inline-block shadow-2xl transition-all duration-300 border-2 border-blue-400"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.a>
              <motion.a
                href="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 lg:px-12 lg:py-5 rounded-full font-semibold text-lg inline-block transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Involved
              </motion.a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <button
        className="slider-btn prev absolute left-4 lg:left-8 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-amber-500 text-white p-3 lg:p-4 rounded-full transition-all duration-300 z-20 backdrop-blur-md border border-white/20 hover:border-amber-300 hover:scale-110"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        className="slider-btn next absolute right-4 lg:right-8 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-amber-500 text-white p-3 lg:p-4 rounded-full transition-all duration-300 z-20 backdrop-blur-md border border-white/20 hover:border-amber-300 hover:scale-110"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              index === currentSlide 
                ? 'bg-amber-500 scale-125 shadow-lg' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div 
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;