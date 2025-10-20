// src/pages/programs/LeadershipDevelopment.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserTie, FaMicrophone, FaNetworkWired, FaHandshake } from 'react-icons/fa';

const LeadershipDevelopment = () => {
  const modules = [
    {
      icon: <FaUserTie className="text-4xl" />,
      title: "Leadership Fundamentals",
      description: "Core leadership principles, self-awareness, and personal development"
    },
    {
      icon: <FaMicrophone className="text-4xl" />,
      title: "Public Speaking",
      description: "Effective communication, presentation skills, and confidence building"
    },
    {
      icon: <FaNetworkWired className="text-4xl" />,
      title: "Strategic Networking",
      description: "Building professional relationships and creating opportunities"
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Community Leadership",
      description: "Leading community initiatives and driving social change"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Leadership Development</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Building the next generation of Ethiopian women leaders and change-makers
          </p>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Empowering Women Leaders</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our Leadership Development program is designed to equip women with the skills, 
                confidence, and networks needed to become effective leaders in their communities, 
                workplaces, and the nation at large.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-6">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Program Highlights</h3>
                <ul className="space-y-2 text-blue-700">
                  <li>• 12-week intensive leadership training</li>
                  <li>• One-on-one executive mentorship</li>
                  <li>• Networking with industry leaders</li>
                  <li>• Community project implementation</li>
                  <li>• Alumni network and ongoing support</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=500"
                alt="Women Leadership"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Leadership Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Graduates</span>
                  <span className="font-bold text-blue-600">2,500+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Community Projects</span>
                  <span className="font-bold text-cyan-600">300+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Leadership Positions</span>
                  <span className="font-bold text-blue-600">1,800+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Modules */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Training Modules</h2>
            <p className="text-xl text-gray-600">Comprehensive leadership development curriculum</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {module.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{module.title}</h3>
                <p className="text-gray-600">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Become a Leader</h2>
          <p className="text-xl mb-8">
            Develop your leadership potential and make a difference in your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/apply"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Join Program
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              Request Info
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeadershipDevelopment;