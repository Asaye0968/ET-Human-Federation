// src/pages/partnership/Partners.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaHandshake, FaUniversity, FaGlobe, FaBuilding } from 'react-icons/fa';
import img from '../../assets/r19.jpg'
const Partners = () => {
  const partnerCategories = [
    {
      icon: <FaUniversity className="text-4xl" />,
      title: "Government Agencies",
      description: "Federal and regional government partnerships"
    },
    {
      icon: <FaGlobe className="text-4xl" />,
      title: "International Organizations",
      description: "Global NGOs and development agencies"
    },
    {
      icon: <FaBuilding className="text-4xl" />,
      title: "Private Sector",
      description: "Corporate partners and businesses"
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Civil Society",
      description: "Local NGOs and community organizations"
    }
  ];

  const currentPartners = [
    { 
      name: "Ministry of Women & Social Affairs", 
      type: "Government", 
      since: "2015",
      focus: "Policy Advocacy",
      logo: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    { 
      name: "UN Women Ethiopia", 
      type: "International", 
      since: "2016",
      focus: "Gender Equality",
      logo: "https://images.unsplash.com/photo-1611262588024-d12430b98920?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    { 
      name: "Ethiopian Airlines", 
      type: "Private Sector", 
      since: "2018",
      focus: "Women Employment",
      logo: "https://images.unsplash.com/photo-1556388155-2ec2b62cb0f0?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    { 
      name: "ActionAid Ethiopia", 
      type: "Civil Society", 
      since: "2017",
      focus: "Community Development",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    { 
      name: "Commercial Bank of Ethiopia", 
      type: "Private Sector", 
      since: "2019",
      focus: "Women Entrepreneurship",
      logo: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    { 
      name: "USAID Ethiopia", 
      type: "International", 
      since: "2014",
      focus: "Capacity Building",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Partners & MoUs</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Strategic partnerships driving women's empowerment across Ethiopia
          </p>
        </div>
      </section>

      {/* Partnership Impact */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Strategic Collaborations</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Through Memoranda of Understanding (MoUs) with diverse partners, we amplify our impact 
                and create sustainable change for Ethiopian women. Our partnerships are built on shared 
                values, mutual respect, and common goals for women's empowerment.
              </p>
              <div className="bg-indigo-50 rounded-2xl p-6 mb-6 border-l-4 border-indigo-500">
                <h3 className="text-xl font-bold mb-3 text-indigo-800">Partnership Benefits</h3>
                <ul className="space-y-2 text-indigo-700">
                  <li>• Shared resources and expertise</li>
                  <li>• Expanded program reach and impact</li>
                  <li>• Knowledge exchange and capacity building</li>
                  <li>• Sustainable funding and support</li>
                  <li>• Policy influence and advocacy strength</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img}
                alt="Partnership Collaboration"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Partnership Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Active MoUs</span>
                  <span className="font-bold text-indigo-600">45+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Partner Organizations</span>
                  <span className="font-bold text-indigo-600">60+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Joint Programs</span>
                  <span className="font-bold text-indigo-600">85+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Years of Collaboration</span>
                  <span className="font-bold text-indigo-600">8+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Partnership Categories</h2>
            <p className="text-xl text-gray-600">Diverse collaborations for comprehensive impact</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnerCategories.map((category, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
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
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Valued Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPartners.map((partner, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-indigo-500 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{partner.name}</h3>
                    <span className="text-indigo-600 font-semibold">{partner.type}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Since:</span>
                    <span className="font-semibold">{partner.since}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Focus:</span>
                    <span className="font-semibold text-indigo-600">{partner.focus}</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-indigo-500 text-white py-2 rounded-lg font-semibold hover:bg-indigo-600 transition duration-300">
                  View Partnership
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Become Our Partner</h2>
          <p className="text-xl mb-8">
            Join our network of change-makers and create lasting impact for Ethiopian women.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/partnership-invitations"
              className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Partner With Us
            </Link>
            <Link
              to="/ongoing-opportunities"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 transform hover:scale-105"
            >
              View Opportunities
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partners;