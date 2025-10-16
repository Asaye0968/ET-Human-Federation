import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import img1 from "../assets/women.jpg"; // Replace with your image path
import img2 from "../assets/women2.jpg"; // Replace with your image path

export default function WhoWeAre() {
  const [showFull, setShowFull] = useState(false);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Who We Are
        </motion.h2>

        <motion.div
          className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mb-12"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          transition={{ duration: 1, delay: 0.3 }}
        />

        {/* Intro */}
        <motion.div
          className="space-y-6 text-gray-700 text-lg leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p>
            Founded in 2008, the Ethiopian Women's Federation (EWF) is a nationwide organization
            committed to empowering women across Ethiopia. We strive to advance equality, protect
            civic rights, and expand opportunities for women in every region of the country.
          </p>

          <p>
            Guided by the principles of unity, dignity, and leadership, EWF operates through regional
            and local chapters to promote women’s participation in education, governance, and
            sustainable development.
          </p>
        </motion.div>

        {/* Learn More Button */}
        <div className="mt-8 text-center">
          <motion.button
            onClick={() => setShowFull(!showFull)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 text-white font-medium rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md"
          >
            {showFull ? "Show Less" : "Learn More"}
          </motion.button>
        </div>

        {/* Full Background + Images */}
        <AnimatePresence>
          {showFull && (
            <motion.div
              className="mt-10 bg-gray-50 border border-gray-200 rounded-2xl shadow-sm p-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Full Background
              </h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Ethiopian Women’s Federation (EWF) was established in 2008 to enable women in
                Ethiopia to ensure their civic rights and benefits through organized, voluntary, and
                self-driven efforts across all regional states and city administrations.
              </p>

              <p className="text-gray-700 leading-relaxed text-lg mt-4">
                Based on Article 35 of the FDRE Constitution, which guarantees women’s rights, EWF
                has worked tirelessly for over a decade to achieve measurable progress in women’s
                economic, social, and political empowerment.
              </p>

              <p className="text-gray-700 leading-relaxed text-lg mt-4">
                Today, EWF has reached over{" "}
                <span className="font-semibold text-indigo-700">9 million women</span> through its
                organizational structure, spanning kebele, woreda, zonal, regional, and national
                levels — a powerful movement for equality and justice.
              </p>

              {/* Images Section */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.img
                  src={img1}
                  alt="EWF women event"
                  className="rounded-xl shadow-md object-cover w-full h-72"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.img
                  src={img2}
                  alt="EWF community program"
                  className="rounded-xl shadow-md object-cover w-full h-72"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
