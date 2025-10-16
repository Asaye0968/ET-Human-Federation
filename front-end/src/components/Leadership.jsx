import React from "react";
import { motion } from "framer-motion";

const Leadership = () => {
  const leaders = [
    {
      name: "Aster Bekele",
      role: "President",
      bio: "Aster provides strategic direction and represents the Federation in national and international platforms advocating for women's empowerment.",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Selamawit Abebe",
      role: "Vice President",
      bio: "Selamawit oversees community development and ensures coordination across regional women's associations.",
      img: "https://via.placeholder.com/150",
    },
    {
      name: "Hana Tesfaye",
      role: "Executive Director",
      bio: "Hana manages program implementation, donor relations, and ensures transparency in all organizational activities.",
      img: "https://via.placeholder.com/150",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-white to-blue-50 py-20 px-6 md:px-16 overflow-hidden">
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700 mb-12 relative inline-block">
          Leadership
          <span className="block w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-3 rounded-full"></span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={leader.img}
                alt={leader.name}
                className="w-32 h-32 mx-auto rounded-full mb-6 object-cover border-4 border-emerald-200"
              />
              <h2 className="text-2xl font-semibold text-purple-700 mb-2">
                {leader.name}
              </h2>
              <h3 className="text-blue-500 mb-4 font-medium">
                {leader.role}
              </h3>
              <p className="text-gray-700 leading-relaxed">{leader.bio}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Leadership;
