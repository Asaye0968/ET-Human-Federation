import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section
      className="min-h-screen bg-white px-6 py-24 text-center"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold text-pink-700 mb-6">About Us</h1>
      <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
        Ethiopian Women’s Federation (EWF) is a national organization committed
        to empowering women and ensuring equality in all aspects of life.
        Established in 2008, EWF has worked tirelessly to advocate for women’s
        rights, leadership, and inclusion in Ethiopia’s development.
      </p>
    </motion.section>
  );
};

export default About;
