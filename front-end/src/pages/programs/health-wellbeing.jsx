// src/pages/programs/HealthWellbeing.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaStethoscope, FaUsers, FaAppleAlt } from 'react-icons/fa';

const HealthWellbeing = () => {
  const services = [
    {
      icon: <FaStethoscope className="text-4xl" />,
      title: "Medical Screenings",
      description: "Regular health check-ups and preventive care services"
    },
    {
      icon: <FaAppleAlt className="text-4xl" />,
      title: "Nutrition Education",
      description: "Healthy eating habits and nutritional guidance"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Support Groups",
      description: "Community support for mental health and wellness"
    },
    {
      icon: <FaHeartbeat className="text-4xl" />,
      title: "Health Education",
      description: "Workshops on reproductive health and disease prevention"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Health & Well-being</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Promoting holistic health and wellness for Ethiopian women and their families
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Comprehensive Health Services</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our Health & Well-being program addresses the unique health challenges faced by 
                Ethiopian women, providing accessible healthcare services, education, and support 
                to ensure physical and mental wellness.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Reproductive health services and education</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Mental health counseling and support</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Nutrition and wellness programs</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Preventive healthcare screenings</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500"
                alt="Health Services"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Health Impact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">25,000+</div>
                  <div className="text-gray-600">Health Screenings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15,000+</div>
                  <div className="text-gray-600">Women Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-gray-600">Health Workshops</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">50+</div>
                  <div className="text-gray-600">Communities Reached</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Health Services</h2>
            <p className="text-xl text-gray-600">Comprehensive care for women's health and wellness</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prioritize Your Health</h2>
          <p className="text-xl mb-8">
            Access comprehensive health services and support for you and your family.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Find Services
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105"
            >
              Get Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthWellbeing;