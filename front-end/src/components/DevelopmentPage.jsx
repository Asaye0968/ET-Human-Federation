import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/women.jpg"; // choose a relevant hero image
import program1 from "../assets/women2.jpg";
import program2 from "../assets/women.jpg";

export default function DevelopmentPage() {
  return (
    <div className="development-page bg-white text-gray-800">
      {/* Hero / Banner */}
      <section className="relative h-96 overflow-hidden">
        <img
          src={heroImg}
          alt="IGA Hero"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Development & Organization / IGA
          </motion.h1>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-16">
        {/* Background & History */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-semibold">History & Background</h2>
          <p className="leading-relaxed">
            The Ethiopian Women’s Federation (EWF) initiated its Development & Organization program
            with a focus on income-generating activities (IGA) to strengthen women’s economic
            resilience. Over time, we have piloted numerous projects across regions, including farming
            cooperatives, artisan crafts, small-scale enterprises, and local value chains.
          </p>
        </motion.section>

        {/* IGA Programs */}
        <motion.section
          className="space-y-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-3xl font-semibold text-center">Our IGA Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={program1}
                alt="Program 1"
                className="w-full h-56 object-cover object-center"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">Agricultural Cooperatives</h3>
                <p className="leading-relaxed text-gray-600">
                  We support women-led cooperatives in agriculture by providing seeds, training,
                  and market access support.
                </p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="overflow-hidden rounded-lg shadow-lg"
            >
              <img
                src={program2}
                alt="Program 2"
                className="w-full h-56 object-cover object-center"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">Artisan & Crafts Enterprise</h3>
                <p className="leading-relaxed text-gray-600">
                  Women are empowered with skills in traditional crafts and supported to turn them
                  into sustainable businesses with branding and distribution linkages.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Organizational Structure */}
        <motion.section
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-semibold">Organizational Structure</h2>
          <p className="leading-relaxed">
            EWF’s IGA & Development operations are structured across national, regional, zonal, and
            local chapters. Each unit is tasked with program implementation, monitoring, capacity
            building, and community mobilization.
          </p>
          {/* You could add an org chart SVG or image here */}
        </motion.section>

        {/* Achievements & Impact */}
        <motion.section
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-3xl font-semibold">Achievements & Impact</h2>
          <ul className="list-disc list-inside leading-relaxed text-gray-600 space-y-2">
            <li>Reached over 20,000 women across multiple regions with IGA training</li>
            <li>Created 500+ women-led small businesses</li>
            <li>Increased average household income by 30% in project areas</li>
            <li>Secured market linkages for local products in urban centers</li>
          </ul>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-semibold mb-4">Join Our Efforts</h3>
          <p className="mb-6 leading-relaxed">
            Support our IGA initiatives. Get trained, volunteer, or partner with EWF to expand
            opportunities for women across Ethiopia.
          </p>
          <button 
            className="px-8 py-3 bg-indigo-600 text-white font-medium rounded-full hover:bg-indigo-700 transition"
          >
            <a href='/contact'>
            Get Involved
            </a>
          </button>
        </motion.section>
      </div>
    </div>
  );
}
