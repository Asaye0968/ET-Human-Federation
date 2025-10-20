// pages/institutional/Vision.js
import React from "react";
import { Link } from "react-router-dom";
import { FaEye, FaGlobe, FaUsers, FaStar, FaChartLine } from "react-icons/fa";
import img2 from '../../assets/r25.jpg'
const Vision = () => {
  const visionPillars = [
    {
      icon: <FaGlobe className="text-4xl" />,
      title: "Nationwide Impact",
      description: "Reaching every corner of Ethiopia with our empowerment programs"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Inclusive Society",
      description: "Creating spaces where every woman's voice is heard and valued"
    },
    {
      icon: <FaStar className="text-4xl" />,
      title: "Excellence in Service",
      description: "Delivering high-quality programs that create lasting change"
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Sustainable Growth",
      description: "Building programs that continue to benefit generations to come"
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Vision</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Creating a future of equality, opportunity, and empowerment for all Ethiopian women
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
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Vision for Ethiopia</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    We envision an Ethiopia where every woman and girl can realize her full potential, 
                    free from discrimination and barriers. A nation where women lead in every sector, 
                    from boardrooms to community leadership, driving sustainable development and 
                    creating a more equitable society for all.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Our vision extends beyond individual empowerment to systemic transformation - 
                    creating institutions, policies, and cultural norms that support and celebrate 
                    women's contributions to Ethiopia's growth and prosperity.
                  </p>
                  <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
                    <p className="text-purple-800 font-semibold italic">
                      "We dream of an Ethiopia where a girl's potential is limited only by her imagination, 
                      not by her gender. Where women's leadership is the norm, not the exception."
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <img 
                    src={img2} 
                    alt="Vision for Empowerment"
                    className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Vision Pillars */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Pillars of Our Vision</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Four foundational principles guide our vision and shape our approach to women's empowerment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {visionPillars.map((pillar, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{pillar.title}</h3>
                  <p className="text-gray-600">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Future Outlook */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Our 2030 Vision</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              By 2030, we aim to transform the landscape of women's empowerment in Ethiopia through 
              strategic initiatives and collaborative partnerships.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-purple-600 mb-2">1M+</div>
                <div className="text-gray-600">Women Empowered</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Regional Coverage</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
                <div className="text-gray-600">Policy Changes</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us in Building This Vision</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Together, we can create the Ethiopia we envision - where every woman thrives and leads.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Involved
            </Link>
            <Link
              to="/goal"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vision;