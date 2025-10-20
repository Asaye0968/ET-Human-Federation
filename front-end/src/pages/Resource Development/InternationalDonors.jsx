// src/pages/resource/InternationalDonors.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaGlobe, FaHandshake, FaUniversity, FaAward } from 'react-icons/fa';
import img from '../../assets/r19.jpg'

const InternationalDonors = () => {
  const donorTypes = [
    {
      icon: <FaUniversity className="text-4xl" />,
      title: "International NGOs",
      description: "Global organizations supporting women's rights"
    },
    {
      icon: <FaGlobe className="text-4xl" />,
      title: "Multilateral Agencies",
      description: "UN agencies and international bodies"
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Bilateral Partners",
      description: "Government development agencies"
    },
    {
      icon: <FaAward className="text-4xl" />,
      title: "Foundations",
      description: "International philanthropic foundations"
    }
  ];

  const internationalPartners = [
    { name: "UN Women", country: "International", focus: "Gender Equality" },
    { name: "USAID", country: "United States", focus: "Development" },
    { name: "European Union", country: "Europe", focus: "Empowerment" },
    { name: "Global Affairs Canada", country: "Canada", focus: "Women's Rights" },
    { name: "SIDA", country: "Sweden", focus: "Gender Mainstreaming" },
    { name: "NORAD", country: "Norway", focus: "Capacity Building" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl text-blue-500 md:text-6xl font-bold mb-6">International Donors</h1>
          <p className="text-xl text-purple-500 md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Global partnerships for Ethiopian women's empowerment and development
          </p>
        </div>
      </section>

      {/* Global Impact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Global Support Network</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We collaborate with international organizations, governments, and global 
                foundations to bring world-class resources and expertise to Ethiopian women. 
                Our international partnerships enable us to implement large-scale programs 
                with sustainable impact.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-6 border-l-4 border-blue-500">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Partnership Features</h3>
                <ul className="space-y-2 text-blue-700">
                  <li>• Access to global best practices and expertise</li>
                  <li>• Technical assistance and capacity building</li>
                  <li>• Cross-cultural exchange and learning</li>
                  <li>• Sustainable funding for long-term programs</li>
                  <li>• International networking opportunities</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img}
                alt="International Collaboration"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Global Reach</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">International Partners</span>
                  <span className="font-bold text-blue-600">25+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Countries Represented</span>
                  <span className="font-bold text-blue-600">15+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Global Projects</span>
                  <span className="font-bold text-blue-600">40+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">International Funding</span>
                  <span className="font-bold text-blue-600">$5M+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donor Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">International Partnership Types</h2>
            <p className="text-xl text-gray-600">Diverse global collaboration opportunities</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {donorTypes.map((type, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{type.title}</h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current International Partners */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our International Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internationalPartners.map((partner, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-500 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{partner.name}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Country:</span>
                    <span className="font-semibold text-blue-600">{partner.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Focus Area:</span>
                    <span className="font-semibold text-blue-600">{partner.focus}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Global Network</h2>
          <p className="text-xl mb-8">
            Partner with us to create sustainable change for Ethiopian women and communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/international-partnership"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Become a Partner
            </Link>
            <Link
              to="/projects"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InternationalDonors;