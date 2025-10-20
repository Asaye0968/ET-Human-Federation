// src/pages/resource/LocalDonors.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaHandHoldingHeart, FaBuilding, FaUsers, FaHandshake } from 'react-icons/fa';
import img1 from '../../assets/r15.jpg'
const LocalDonors = () => {
  const donorCategories = [
    {
      icon: <FaBuilding className="text-4xl" />,
      title: "Corporate Partners",
      description: "Ethiopian businesses supporting women empowerment"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Community Organizations",
      description: "Local NGOs and community groups"
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Individual Supporters",
      description: "Local philanthropists and supporters"
    },
    {
      icon: <FaHandHoldingHeart className="text-4xl" />,
      title: "In-Kind Donations",
      description: "Material and service contributions"
    }
  ];

  const currentPartners = [
    { name: "Commercial Bank of Ethiopia", type: "Corporate", since: "2018" },
    { name: "Ethiopian Airlines", type: "Corporate", since: "2019" },
    { name: "Awash Bank", type: "Corporate", since: "2020" },
    { name: "Dashen Bank", type: "Corporate", since: "2021" },
    { name: "Hibret Bank", type: "Corporate", since: "2019" },
    { name: "Ethio Telecom", type: "Corporate", since: "2020" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Local Donors & Partners</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Empowering Ethiopian women through local partnerships and community support
          </p>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Local Support for Ethiopian Women</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our local donor network comprises Ethiopian businesses, community organizations, 
                and individual supporters who are committed to advancing women's rights and 
                economic empowerment across the nation.
              </p>
              <div className="bg-green-50 rounded-2xl p-6 mb-6 border-l-4 border-green-500">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Partnership Benefits</h3>
                <ul className="space-y-2 text-blue-700">
                  <li>• Direct impact on Ethiopian women and communities</li>
                  <li>• Corporate social responsibility fulfillment</li>
                  <li>• Networking with like-minded organizations</li>
                  <li>• Tax benefits and recognition</li>
                  <li>• Community engagement opportunities</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img1}
                
                alt="Local Partnership"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Local Impact Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Local Corporate Partners</span>
                  <span className="font-bold text-blue-600">50+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Community Organizations</span>
                  <span className="font-bold text-blue-600">120+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Individual Supporters</span>
                  <span className="font-bold text-blue-600">2,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Annual Local Funding</span>
                  <span className="font-bold text-blue-600">ETB 15M+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donor Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Donor Categories</h2>
            <p className="text-xl text-gray-600">Join our network of local supporters</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {donorCategories.map((category, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Local Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPartners.map((partner, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-500">
                <h3 className="text-xl font-bold mb-2 text-gray-800">{partner.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-blue-600 font-semibold">{partner.type}</span>
                  <span className="text-gray-500 text-sm">Since {partner.since}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Become a Local Partner</h2>
          <p className="text-xl mb-8">
            Join us in creating meaningful change for Ethiopian women and their communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Partner With Us
            </Link>
            <Link
              to="/donation-process"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocalDonors;