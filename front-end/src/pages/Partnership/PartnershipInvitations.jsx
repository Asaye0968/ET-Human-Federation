// src/pages/partnership/PartnershipInvitations.js
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHandshake, 
  FaLightbulb, 
  FaUsers, 
  FaChartLine, 
  FaArrowRight, 
  FaCheckCircle, 
  FaMapMarkerAlt, 
  FaUserFriends,
  FaRocket,
  FaFileSignature,
  FaHandsHelping,
  FaStar,
  FaGlobe,
  FaShieldAlt,
  FaAward,
  FaHeart
} from 'react-icons/fa';

const PartnershipInvitations = () => {
  const partnershipTypes = [
    {
      icon: <FaHandshake className="text-3xl" />,
      title: "Strategic Partnership",
      description: "Long-term collaboration for sustainable program implementation and shared vision",
      benefits: ["Shared resources and expertise", "Joint funding opportunities", "Capacity building programs", "Strategic alignment"],
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      icon: <FaLightbulb className="text-3xl" />,
      title: "Innovation Partnership",
      description: "Collaborative research and innovative solutions for women empowerment",
      benefits: ["Research collaboration", "Pilot project implementation", "Knowledge exchange forums", "Technology transfer"],
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50"
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Community Partnership",
      description: "Grassroots collaboration and meaningful community engagement",
      benefits: ["Local impact amplification", "Community ownership models", "Sustainable change initiatives", "Cultural integration"],
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      icon: <FaChartLine className="text-3xl" />,
      title: "Corporate Partnership",
      description: "Business collaboration driving social impact and shared value",
      benefits: ["CSR initiatives development", "Employee engagement programs", "Shared value creation", "Brand alignment"],
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-50 to-red-50"
    }
  ];

  const applicationProcess = [
    {
      step: "01",
      title: "Initial Inquiry",
      description: "Submit your partnership interest through our online form",
      icon: <FaHandsHelping className="text-2xl" />
    },
    {
      step: "02",
      title: "Needs Assessment",
      description: "Our team reviews alignment with strategic objectives",
      icon: <FaFileSignature className="text-2xl" />
    },
    {
      step: "03",
      title: "Proposal Development",
      description: "Co-create detailed partnership proposal and MoU",
      icon: <FaRocket className="text-2xl" />
    },
    {
      step: "04",
      title: "Agreement & Launch",
      description: "Finalize agreement and launch collaborative activities",
      icon: <FaStar className="text-2xl" />
    }
  ];

  const whyPartnerPoints = [
    { icon: <FaGlobe className="text-xl" />, text: "Nationwide reach and credibility with Ethiopian women" },
    { icon: <FaAward className="text-xl" />, text: "Proven track record of successful program implementation" },
    { icon: <FaUserFriends className="text-xl" />, text: "Strong government and community relationships" },
    { icon: <FaShieldAlt className="text-xl" />, text: "Experienced team with deep sector expertise" },
    { icon: <FaHeart className="text-xl" />, text: "Transparent operations and accountability" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 pt-2">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900 via-blue-800 to-cyan-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            Partnership Invitations
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-8">
            Join hands with us to empower Ethiopian women and transform communities through meaningful collaboration
          </p>
          <Link
            to="/contact?interest=partnership"
            className="inline-flex items-center bg-gradient-to-r from-purple-500 to-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Start Partnership Journey <FaArrowRight className="ml-3" />
          </Link>
        </div>
      </section>

      {/* Partnership Invitation */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Let's Collaborate for Change
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                We invite forward-thinking organizations, institutions, and individuals who share our vision 
                of women's empowerment to partner with us. Together, we can create sustainable impact and 
                drive meaningful change across Ethiopia's diverse communities.
              </p>
              
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 mb-8 border-l-4 border-blue-500 shadow-lg">
                <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center">
                  <FaStar className="mr-3 text-yellow-500" />
                  Why Partner With Us?
                </h3>
                <ul className="space-y-4">
                  {whyPartnerPoints.map((point, index) => (
                    <li key={index} className="flex items-start text-blue-700">
                      <span className="text-blue-500 mr-4 mt-1 flex-shrink-0">
                        {point.icon}
                      </span>
                      <span className="text-lg">{point.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-blue-100">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Partnership Collaboration"
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md"
              />
              <h3 className="text-2xl font-bold mb-6 text-center text-purple-800">Our Partnership Impact</h3>
              <div className="space-y-5">
                {[
                  { label: "Geographic Reach", value: "9 Regions + 2 Cities", icon: <FaMapMarkerAlt className="text-blue-500" /> },
                  { label: "Women Reached", value: "50,000+ annually", icon: <FaUserFriends className="text-green-500" /> },
                  { label: "Program Success Rate", value: "92%", icon: <FaCheckCircle className="text-emerald-500" /> },
                  { label: "Partner Satisfaction", value: "95%", icon: <FaHeart className="text-red-500" /> }
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-blue-50 last:border-b-0">
                    <div className="flex items-center">
                      <span className="text-blue-500 mr-3">{stat.icon}</span>
                      <span className="text-gray-600 font-medium">{stat.label}</span>
                    </div>
                    <span className="text-xl font-bold text-purple-600">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Partnership Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover multiple pathways to collaborate and create lasting impact together
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {partnershipTypes.map((type, index) => (
              <div key={index} className={`group bg-gradient-to-br ${type.bgColor} to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100`}>
                <div className="flex items-start mb-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${type.color} rounded-2xl flex items-center justify-center text-white mr-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {type.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{type.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{type.description}</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <h4 className="font-semibold text-gray-700 text-lg flex items-center">
                    <FaCheckCircle className="text-green-500 mr-2" />
                    Key Benefits:
                  </h4>
                  <ul className="space-y-3">
                    {type.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="text-gray-600 flex items-start">
                        <span className="text-green-500 mr-3 mt-1 flex-shrink-0">
                          <FaCheckCircle />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link
                  to={`/contact?interest=partnership&type=${type.title.toLowerCase().replace(' ', '-')}`}
                  className="w-full bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:from-gray-900 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group"
                >
                  Express Interest
                  <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Partnership Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple and transparent steps to build successful collaborations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applicationProcess.map((step, index) => (
              <div key={index} className="group text-center bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-purple-100">
                <div className={`w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {step.icon}
                </div>
                <div className="mb-4">
                  <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                    Step {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-800 to-cyan-800 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Partner With Us?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto">
            Take the first step towards creating meaningful change and sustainable impact together.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/contact?interest=partnership"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-10 py-4 rounded-full font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center"
            >
              Start Partnership <FaHandshake className="ml-3" />
            </Link>
            <Link
              to="/ongoing-opportunities"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300 transform hover:scale-105 flex items-center"
            >
              View Opportunities <FaArrowRight className="ml-3" />
            </Link>
          </div>
          <p className="mt-8 text-blue-200">
            Have questions? <Link to="/contact" className="text-white font-semibold underline hover:text-cyan-200 transition-colors">Contact our partnership team</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default PartnershipInvitations;