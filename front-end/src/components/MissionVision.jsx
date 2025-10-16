import React from "react";
import { motion } from "framer-motion";

const MissionVision = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20 px-6 md:px-16 overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-10 relative inline-block">
          Mission & Vision
          <span className="block w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-3 rounded-full"></span>
        </h1>

        <div className="bg-white rounded-2xl shadow-lg p-10 md:p-14 text-left space-y-10">
          <div className="border-l-4 border-blue-500 pl-6">
            <h2 className="text-3xl font-semibold text-blue-700 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              To empower Ethiopian women through access to education,
              leadership, and entrepreneurship opportunities, enabling them to
              become active and equal participants in every aspect of national
              development.
            </p>
          </div>

          <div className="border-l-4 border-blue-500 pl-6">
            <h2 className="text-3xl font-semibold text-blue-700 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-700 leading-relaxed">
              To build an inclusive and equitable society where women’s voices
              are valued, leadership is shared, and opportunities are equally
              accessible to all — shaping a stronger, united Ethiopia.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MissionVision;
