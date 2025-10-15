import React from "react";
import { motion, useAnimation } from "framer-motion";
import { 
  FaHandsHelping, 
  FaChalkboardTeacher, 
  FaMoneyBillWave, 
  FaHeartbeat, 
  FaBookOpen, 
  FaGavel, 
  FaUsers, 
  FaFirstAid
} from "react-icons/fa";

const services = [
  { icon: FaHandsHelping, title: "Advocacy for Women's Rights", description: "Promoting and protecting women's rights through strategic advocacy and policy influence for gender equality.", gradient: ["#8B5CF6", "#3B82F6"] },
  { icon: FaChalkboardTeacher, title: "Capacity Building", description: "Comprehensive training programs to enhance leadership skills and professional development for women.", gradient: ["#059669", "#14B8A6"] },
  { icon: FaMoneyBillWave, title: "Economic Empowerment", description: "Sustainable economic initiatives and financial literacy programs for women's financial independence.", gradient: ["#D97706", "#F59E0B"] },
  { icon: FaHeartbeat, title: "Health & Well-being", description: "Holistic health programs focusing on maternal care, mental health, and preventive healthcare.", gradient: ["#E11D48", "#EC4899"] },
  { icon: FaBookOpen, title: "Educational Support", description: "Scholarships, literacy programs, and educational resources to bridge the gender gap in education.", gradient: ["#6366F1", "#A78BFA"] },
  { icon: FaGavel, title: "Legal Aid Services", description: "Professional legal assistance and support for women facing discrimination and legal challenges.", gradient: ["#374151", "#6B7280"] },
  { icon: FaUsers, title: "Community Development", description: "Community-led projects that foster social cohesion and sustainable development initiatives.", gradient: ["#06B6D4", "#3B82F6"] },
  { icon: FaFirstAid, title: "Emergency Response", description: "Rapid response systems and support services for women in crisis situations and emergencies.", gradient: ["#DC2626", "#F43F5E"] },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
const cardVariants = { hidden: { opacity: 0, y: 30, scale: 0.95 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6 } } };

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 className="text-5xl font-light text-gray-900 mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
          >
            Our <span className="font-semibold text-gray-900">Services</span>
          </motion.h2>
          <motion.div className="w-20 h-0.5 bg-gradient-to-r from-gray-400 to-gray-600 mx-auto mb-8"
            initial={{ width: 0 }} whileInView={{ width: 80 }} transition={{ duration: 1, delay: 0.3 }}
          />
          <motion.p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}
          >
            Empowering women through comprehensive programs designed to create lasting impact and sustainable development in communities across Ethiopia.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} variants={cardVariants} whileHover={{ y: -10, scale: 1.03 }} className="group relative">
                <div className="relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-500 flex flex-col items-center text-center shadow-md hover:shadow-2xl overflow-hidden h-full">

                  {/* Animated Gradient Icon */}
                  <motion.div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-6"
                    style={{ background: `linear-gradient(45deg, ${service.gradient[0]}, ${service.gradient[1]})` }}
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 transition-colors duration-300 group-hover:text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>

                  {/* Bottom hover line */}
                  <div className="absolute bottom-6 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
