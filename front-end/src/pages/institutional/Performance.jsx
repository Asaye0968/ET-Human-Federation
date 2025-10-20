// src/pages/transparency/Performance.jsx
import React from "react";
import { FaChartLine, FaAward, FaUsers, FaHandsHelping } from "react-icons/fa";

const metrics = [
  { icon: <FaUsers className="text-4xl text-blue-600" />, label: "Members Engaged", value: "25,000+" },
  { icon: <FaChartLine className="text-4xl text-green-600" />, label: "Programs Implemented", value: "150+" },
  { icon: <FaHandsHelping className="text-4xl text-purple-600" />, label: "Community Beneficiaries", value: "80,000+" },
  { icon: <FaAward className="text-4xl text-amber-500" />, label: "Awards & Recognitions", value: "12+" },
];

const Performance = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-black/50 py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Organizational Performance
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Tracking our impact and achievements to ensure transparency, accountability, and effectiveness across all regions.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Performance Indicators</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our performance metrics demonstrate the reach and effectiveness of our programs across Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="bg-white  rounded-2xl p-6 shadow-md hover:shadow-lg transition cursor-pointer text-center"
              >
                <div className="mb-4 justify-items-center">{metric.icon}</div>
                <h3 className="text-xl font-bold mb-2">{metric.value}</h3>
                <p className="text-gray-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Be Part of Our Impact
          </h2>
          <p className="text-lg mb-8">
            Contribute to our programs and help us create meaningful change for women across Ethiopia.
          </p>
          <a
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          >
            Support Our Work
          </a>
        </div>
      </section>
    </div>
  );
};

export default Performance;
