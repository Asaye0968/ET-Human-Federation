// src/pages/economic/PeaceBuilding.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaPeace, FaHandsHelping, FaUsers, FaHeart, FaShieldAlt, FaTree } from 'react-icons/fa';

const PeaceBuilding = () => {
  const peacePrograms = [
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Conflict Resolution",
      description: "Mediation and dialogue facilitation in communities",
      impact: "500+ conflicts resolved",
      locations: ["All Regions"]
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Community Dialogue",
      description: "Inter-community peace forums and discussions",
      impact: "200+ dialogues conducted",
      locations: ["Conflict-affected areas"]
    },
    {
      icon: <FaHeart className="text-4xl" />,
      title: "Trauma Healing",
      description: "Counseling and psychosocial support services",
      impact: "3,000+ individuals supported",
      locations: ["All Regional Centers"]
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: "Peace Education",
      description: "School and community peace education programs",
      impact: "15,000+ students reached",
      locations: ["Schools Nationwide"]
    },
    {
      icon: <FaTree className="text-4xl" />,
      title: "Social Cohesion",
      description: "Activities promoting unity and understanding",
      impact: "100+ communities engaged",
      locations: ["Multi-ethnic regions"]
    },
    {
      icon: <FaPeace className="text-4xl" />,
      title: "Women Peacemakers",
      description: "Training women as community peace ambassadors",
      impact: "2,000+ women trained",
      locations: ["All Regional Capitals"]
    }
  ];

  const successMetrics = [
    { number: "50,000+", label: "People Reached" },
    { number: "300+", label: "Peace Committees" },
    { number: "85%", label: "Conflict Reduction" },
    { number: "2,000+", label: "Peace Ambassadors" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-teal-600 to-cyan-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Peace Building</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Empowering Ethiopian women as agents of peace and reconciliation
          </p>
        </div>
      </section>

      {/* Peace Impact */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Women Building Peace</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Ethiopian women play a crucial role in peacebuilding and conflict resolution. 
                Our programs empower women with the skills and platforms needed to foster 
                dialogue, mediate conflicts, and build sustainable peace in their communities.
              </p>
              <div className="bg-teal-50 rounded-2xl p-6 mb-6 border-l-4 border-teal-500">
                <h3 className="text-xl font-bold mb-3 text-teal-800">Our Approach</h3>
                <ul className="space-y-2 text-teal-700">
                  <li>• Women-led peace initiatives and mediation</li>
                  <li>• Community-based conflict resolution</li>
                  <li>• Inter-ethnic dialogue and reconciliation</li>
                  <li>• Trauma healing and psychosocial support</li>
                  <li>• Peace education in schools and communities</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Peace Building"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Peace Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Communities Engaged</span>
                  <span className="font-bold text-teal-600">150+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Peace Agreements</span>
                  <span className="font-bold text-teal-600">45+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Women Mediators</span>
                  <span className="font-bold text-teal-600">500+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Years of Work</span>
                  <span className="font-bold text-teal-600">10+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Peace Impact</h2>
            <p className="text-xl text-gray-600">Measurable results in building sustainable peace</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {successMetrics.map((metric, index) => (
              <div key={index} className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6">
                <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">{metric.number}</div>
                <div className="text-gray-600">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peace Programs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Peace Building Programs</h2>
            <p className="text-xl text-gray-600">Comprehensive approaches to conflict resolution and peace</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {peacePrograms.map((program, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center text-white mb-4">
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{program.title}</h3>
                <p className="text-gray-600 mb-4">{program.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Impact:</span>
                    <span className="font-semibold text-teal-600">{program.impact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Locations:</span>
                    <span className="font-semibold">{program.locations.join(', ')}</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-teal-500 text-white py-2 rounded-lg font-semibold hover:bg-teal-600 transition duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Peace Movement</h2>
          <p className="text-xl mb-8">
            Become a peace ambassador and help build harmonious communities across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/peace-education"
              className="bg-white text-teal-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Trained
            </Link>
            <Link
              to="/media-advocacy"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-teal-600 transition-all duration-300 transform hover:scale-105"
            >
              Advocate for Peace
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PeaceBuilding;