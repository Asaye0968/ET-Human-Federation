import React from "react";
import { motion } from "framer-motion";

const History = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 px-6 md:px-16 overflow-hidden">
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-6 relative inline-block">
          Our History
          <span className="block w-24 h-1 bg-gradient-to-r from-green-500 to-blue-600 mx-auto mt-3 rounded-full"></span>
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          The Ethiopian Women's Federation was founded with a clear vision to
          unite and empower women across Ethiopia. Since its establishment, the
          Federation has been a strong advocate for women’s rights, leadership
          inclusion, and economic participation.
        </p>

        <p className="text-gray-700 leading-relaxed mb-6">
          Through partnerships with government institutions, NGOs, and
          international organizations, the Federation continues to champion
          gender equality and sustainable development. Over time, our programs
          have grown to reach millions of women nationwide, fostering
          self-reliance and inspiring future generations.
        </p>

        <p className="text-gray-700 leading-relaxed">
          Our history is a story of resilience, collaboration, and progress —
          empowering women to become key contributors to Ethiopia’s social and
          economic growth.
        </p>
      </motion.div>
    </section>
  );
};

export default History;
