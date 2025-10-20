// pages/institutional/Mission.js
import React from "react";
import { Link } from "react-router-dom";
import { FaBullseye, FaHandsHelping, FaUsers, FaChartLine, FaHeart, FaShieldAlt } from "react-icons/fa";
import img2 from '../../assets/r25.jpg';

const Mission = () => {
  const missionPrinciples = [
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Community-Centered",
      description: "Working with communities to identify needs and co-create solutions"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Inclusive Approach",
      description: "Ensuring no woman is left behind, regardless of background or circumstance"
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Sustainable Impact",
      description: "Building programs that create lasting change beyond our direct involvement"
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: "Accountability",
      description: "Transparent operations and measurable results for all stakeholders"
    }
  ];

  const focusAreas = [
    {
      title: "Economic Empowerment",
      description: "Creating sustainable livelihoods through skills training and entrepreneurship",
      stats: "25,000+ women supported"
    },
    {
      title: "Education & Leadership",
      description: "Building the next generation of women leaders through education and mentorship",
      stats: "15,000+ leaders trained"
    },
    {
      title: "Health & Wellbeing",
      description: "Ensuring access to healthcare and promoting overall wellbeing for women",
      stats: "50,000+ healthcare access"
    },
    {
      title: "Rights & Advocacy",
      description: "Protecting women's rights and advocating for policy changes",
      stats: "10+ policy reforms"
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Mission</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Driving positive change through dedicated service and empowerment
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Core Mission</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    To empower women and communities through sustainable development initiatives, 
                    education, and economic opportunities that foster independence and growth. We are 
                    committed to creating lasting change by addressing the root causes of inequality 
                    and providing the tools needed for communities to thrive.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Through strategic partnerships, evidence-based programs, and community-led approaches, 
                    we work to transform the lives of Ethiopian women, enabling them to become agents of 
                    change in their families, communities, and the nation at large.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <p className="text-blue-800 font-semibold italic text-lg">
                      "Empowering one woman empowers an entire community. Our mission is to create 
                      ripple effects of positive change that transform societies and build a more 
                      equitable Ethiopia for generations to come."
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <img 
                    src={img2} 
                    alt="Empowerment Mission"
                    className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Mission Principles */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Guiding Principles</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Core values that shape our approach and define how we work
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {missionPrinciples.map((principle, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    {principle.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{principle.title}</h3>
                  <p className="text-gray-600">{principle.description}</p>
                </div>
              ))}
            </div>

            {/* Focus Areas */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Focus Areas</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {focusAreas.map((area, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{area.title}</h3>
                    <p className="text-gray-600 mb-4">{area.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 font-semibold">{area.stats}</span>
                      <Link 
                        to={`/${area.title.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-blue-500 hover:text-blue-700 font-semibold text-sm"
                      >
                        Learn more →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Impact Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our Mission in Action</h2>
            <p className="text-xl text-gray-600 mb-8">
              Transforming lives through dedicated programs and community partnerships
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">50,000+</div>
                <div className="text-gray-600">Women Empowered</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">14</div>
                <div className="text-gray-600">Regions Reached</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
                <div className="text-gray-600">Communities Served</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">25</div>
                <div className="text-gray-600">Partner Organizations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Together, we can create a Ethiopia where every woman has the opportunity to thrive and lead.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Involved
            </Link>
            <Link
              to="/vision"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              See Our Vision
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mission;