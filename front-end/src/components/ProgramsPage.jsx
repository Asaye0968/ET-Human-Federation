import React from "react";
import { motion } from "framer-motion";
import { FaHandsHelping, FaChalkboardTeacher, FaSeedling } from "react-icons/fa";

const programs = [
  {
    icon: <FaHandsHelping className="text-pink-700 text-3xl mb-4" />,
    title: "Leadership Training",
    desc: "Empowering women with leadership and management skills.",
    image: "https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?crop=entropy&cs=tinysrgb&fit=max&w=800&q=80",
  },
  {
    icon: <FaChalkboardTeacher className="text-pink-700 text-3xl mb-4" />,
    title: "Education Support",
    desc: "Providing access to education and literacy programs for young girls.",
    image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?crop=entropy&cs=tinysrgb&fit=max&w=800&q=80",
  },
  {
    icon: <FaSeedling className="text-pink-700 text-3xl mb-4" />,
    title: "Economic Development",
    desc: "Encouraging entrepreneurship and small-scale business initiatives.",
    image: "https://images.unsplash.com/photo-1573497491208-6b1acb260507?crop=entropy&cs=tinysrgb&fit=max&w=800&q=80",
  },
];

const ProgramsPage = () => {
  return (
    <section className="min-h-screen">
      {/* Hero Banner */}
      <div
        className="relative h-80 md:h-96 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?ixlib=rb-4.0.3&w=1200&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our Programs
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-2xl">
            Empowering Ethiopian women through education, leadership, and development initiatives.
          </p>
        </div>
      </div>

      {/* Program Cards */}
      <motion.div
        className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-8"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {programs.map((program, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300"
          >
            <div className="h-48 md:h-56 w-full overflow-hidden">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 text-center">
              {program.icon}
              <h3 className="text-xl font-semibold mb-2 text-pink-700">
                {program.title}
              </h3>
              <p className="text-gray-600 text-sm">{program.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Call to Action */}
      <div className="bg-blue-100 py-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-pink-700">
          Join Our Programs Today
        </h2>
        <p className="text-gray-700 mb-6 max-w-xl mx-auto">
          Be part of our mission to empower Ethiopian women and strengthen communities.
        </p>
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.05 }}
          className="bg-blue-500 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-amber-600"
        >
          Get Involved
        </motion.a>
      </div>
    </section>
  );
};

export default ProgramsPage;
