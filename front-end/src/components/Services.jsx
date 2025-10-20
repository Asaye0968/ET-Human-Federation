import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHandsHelping, FaChalkboardTeacher, FaMoneyBillWave, FaHeartbeat, FaBookOpen, FaGavel, FaUsers, FaFirstAid } from "react-icons/fa";

const services = [
  { icon: FaHandsHelping, title: "Advocacy", description: "Promoting women's rights.", gradient: ["#8B5CF6", "#3B82F6"] },
  { icon: FaChalkboardTeacher, title: "Capacity Building", description: "Leadership and professional training.", gradient: ["#059669", "#14B8A6"] },
  { icon: FaMoneyBillWave, title: "Economic Empowerment", description: "Financial literacy initiatives.", gradient: ["#D97706", "#F59E0B"] },
  { icon: FaHeartbeat, title: "Health & Well-being", description: "Maternal and mental health programs.", gradient: ["#E11D48", "#EC4899"] },
  { icon: FaBookOpen, title: "Educational Support", description: "Scholarships and literacy programs.", gradient: ["#6366F1", "#A78BFA"] },
  { icon: FaGavel, title: "Legal Aid", description: "Support for women facing discrimination.", gradient: ["#374151", "#6B7280"] },
  { icon: FaUsers, title: "Community Development", description: "Fostering social cohesion.", gradient: ["#06B6D4", "#3B82F6"] },
  { icon: FaFirstAid, title: "Emergency Response", description: "Rapid crisis support.", gradient: ["#DC2626", "#F43F5E"] },
];

export default function ServicesHomepage() {
  const [visibleCount, setVisibleCount] = useState(4);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, services.length));
  };

  return (
    <section className="py-20 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-purple-700 mb-3">Our Services</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Key programs designed to empower women and strengthen communities across Ethiopia.
        </p>
      </div>

      <motion.div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.slice(0, visibleCount).map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div key={i} whileHover={{ y: -5, scale: 1.03 }} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: `linear-gradient(135deg, ${service.gradient[0]}, ${service.gradient[1]})` }}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-purple-600 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {visibleCount < services.length && (
        <div className="text-center mt-12">
          <button onClick={handleLoadMore} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
            Load More
          </button>
        </div>
      )}
    </section>
  );
}
