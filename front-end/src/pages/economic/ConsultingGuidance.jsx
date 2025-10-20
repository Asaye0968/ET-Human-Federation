// src/pages/economic/ConsultingGuidance.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBusinessTime, FaChartLine, FaHandshake, FaUsers, FaLightbulb, FaMoneyBillWave } from 'react-icons/fa';

const ConsultingGuidance = () => {
  const services = [
    {
      icon: <FaBusinessTime className="text-4xl" />,
      title: "Business Planning",
      description: "Comprehensive business plan development and feasibility studies",
      features: ["Market Analysis", "Financial Projections", "Risk Assessment"]
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Financial Management",
      description: "Accounting, budgeting, and financial planning services",
      features: ["Bookkeeping", "Cash Flow Management", "Investment Planning"]
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Legal Advisory",
      description: "Business registration, compliance, and legal framework support",
      features: ["Company Registration", "Contract Review", "Regulatory Compliance"]
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Marketing Strategy",
      description: "Brand development, digital marketing, and sales strategies",
      features: ["Brand Identity", "Digital Presence", "Sales Channels"]
    },
    {
      icon: <FaLightbulb className="text-4xl" />,
      title: "Innovation Coaching",
      description: "Product development and business innovation guidance",
      features: ["Product Design", "Process Improvement", "Innovation Strategy"]
    },
    {
      icon: <FaMoneyBillWave className="text-4xl" />,
      title: "Funding Access",
      description: "Loan applications, grant writing, and investor pitching",
      features: ["Loan Applications", "Grant Proposals", "Investor Meetings"]
    }
  ];

  const consultants = [
    {
      name: "Dr. Selamawit Bekele",
      expertise: "Business Development",
      experience: "15+ years",
      specialization: "SME Growth Strategies",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      name: "Ato Michael Teshome",
      expertise: "Financial Advisory",
      experience: "12+ years",
      specialization: "Financial Planning",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      name: "Wrt. Hanna Girma",
      expertise: "Legal Services",
      experience: "10+ years",
      specialization: "Business Law",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Consulting & Guidance</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Expert business advisory services for Ethiopian women entrepreneurs
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Professional Business Support</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our team of experienced consultants provides comprehensive business advisory 
                services to help Ethiopian women entrepreneurs start, grow, and scale their 
                businesses successfully. From initial planning to expansion strategies, we're 
                here to guide you every step of the way.
              </p>
              <div className="bg-purple-50 rounded-2xl p-6 mb-6 border-l-4 border-purple-500">
                <h3 className="text-xl font-bold mb-3 text-purple-800">Why Choose Our Consulting?</h3>
                <ul className="space-y-2 text-purple-700">
                  <li>• Experienced Ethiopian business consultants</li>
                  <li>• Affordable rates and flexible payment options</li>
                  <li>• Practical, implementable advice</li>
                  <li>• Ongoing support and mentorship</li>
                  <li>• Proven track record of success</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Business Consulting"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Consulting Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Businesses Supported</span>
                  <span className="font-bold text-purple-600">2,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-bold text-purple-600">90%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Consulting Hours</span>
                  <span className="font-bold text-purple-600">15,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Client Satisfaction</span>
                  <span className="font-bold text-purple-600">95%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Consulting Services</h2>
            <p className="text-xl text-gray-600">Comprehensive support for your business journey</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-gray-700 flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-4 bg-purple-500 text-white py-2 rounded-lg font-semibold hover:bg-purple-600 transition duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

//consult

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Expert Business Guidance</h2>
          <p className="text-xl mb-8">
            Take your business to the next level with professional consulting services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-consultation"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Book Consultation
            </Link>
            <Link
              to="/training-opportunities"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
            >
              Explore Training
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConsultingGuidance;