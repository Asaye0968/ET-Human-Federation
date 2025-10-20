// src/pages/economic/SuccessStories.js
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaQuoteLeft, 
  FaStar, 
  FaMapMarkerAlt, 
  FaIndustry, 
  FaArrowRight,
  FaUsers,
  FaRocket,
  FaChartLine,
  FaAward,
  FaHeart,
  FaLightbulb
} from 'react-icons/fa';

// Import local images - you'll need to add these to your assets folder
import heroBg from '../../assets/slide11.jpg';
import story1 from '../../assets/r1.jpg';
import story2 from '../../assets/r2.jpg';
import story3 from '../../assets/r3.jpg';
import story4 from '../../assets/r4.jpg';
import story5 from '../../assets/r5.jpg';
import story6 from '../../assets/r6.jpg';

const SuccessStories = () => {
  const successStories = [
    {
      name: "Alemtsehay Bekele",
      business: "Shega Handicrafts",
      location: "Addis Ababa",
      industry: "Handicrafts",
      story: "After receiving entrepreneurship training, I started my handicraft business. Today, I employ 15 women and export our products internationally.",
      image: story1,
      before: "Unemployed",
      after: "Business Owner",
      impact: "15 jobs created",
      rating: 5,
      duration: "2 years"
    },
    {
      name: "Meron Girma",
      business: "Green Valley Agriculture",
      location: "Oromia Region",
      industry: "Agriculture",
      story: "The agricultural training transformed my small farm into a thriving agribusiness. We now supply fresh produce to local markets and hotels.",
      image: story2,
      before: "Subsistence Farmer",
      after: "Agribusiness Owner",
      impact: "Supplies 5 local markets",
      rating: 5,
      duration: "3 years"
    },
    {
      name: "Hirut Worku",
      business: "Digital Solutions PLC",
      location: "Hawassa",
      industry: "Technology",
      story: "Digital literacy training opened new opportunities. I now run a successful IT company providing services to local businesses and government offices.",
      image: story3,
      before: "Secretary",
      after: "Tech Entrepreneur",
      impact: "10 employees",
      rating: 5,
      duration: "2 years"
    },
    {
      name: "Tigist Mulugeta",
      business: "Taste of Ethiopia Restaurant",
      location: "Bahir Dar",
      industry: "Food & Hospitality",
      story: "With food processing training and a small loan, I started a restaurant that now serves 200+ customers daily and has become a local favorite.",
      image: story4,
      before: "Home Cook",
      after: "Restaurant Owner",
      impact: "Serves 200+ daily",
      rating: 4,
      duration: "1.5 years"
    },
    {
      name: "Zewditu Ahmed",
      business: "Zewdi's Fashion House",
      location: "Dire Dawa",
      industry: "Fashion & Tailoring",
      story: "Vocational training in tailoring helped me start my fashion business. We now create custom designs and train other young women in sewing skills.",
      image: story5,
      before: "Tailoring Student",
      after: "Fashion Entrepreneur",
      impact: "Trains 12 apprentices",
      rating: 5,
      duration: "2 years"
    },
    {
      name: "Selamawit Tesfaye",
      business: "Clean Water Initiative",
      location: "Mekele",
      industry: "Social Enterprise",
      story: "Leadership training empowered me to start a social enterprise providing clean water solutions to rural communities, impacting thousands of lives.",
      image: story6,
      before: "Community Volunteer",
      after: "Social Entrepreneur",
      impact: "10,000+ people served",
      rating: 5,
      duration: "4 years"
    }
  ];

  const impactStats = [
    { number: "15,000+", label: "Women Empowered", icon: <FaUsers />, color: "from-purple-500 to-pink-500" },
    { number: "2,500+", label: "Businesses Started", icon: <FaRocket />, color: "from-blue-500 to-cyan-500" },
    { number: "8,000+", label: "Jobs Created", icon: <FaChartLine />, color: "from-green-500 to-emerald-500" },
    { number: "85%", label: "Success Rate", icon: <FaAward />, color: "from-orange-500 to-red-500" }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={i < rating ? "text-yellow-400" : "text-gray-300"} 
        size={14}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pt-2">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900 via-blue-800 to-pink-700 text-white py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        ></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-white/30">
            <FaHeart className="text-pink-300 mr-2" />
            <span className="text-sm font-semibold">Inspiring Transformations</span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Success Stories
          </h1>
          <p className="text-xl sm:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Empowering Ethiopian women to write their own stories of success and transformation
          </p>
          <Link
            to="/training-opportunities"
            className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl group"
          >
            Start Your Journey <FaArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Transforming Lives, Building Futures
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories of courage, determination, and success from women across Ethiopia
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div key={index} className="group text-center bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {stat.icon}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Stories of Transformation
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet the incredible women who turned their dreams into reality through empowerment and opportunity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 overflow-hidden border border-gray-100">
                {/* Image Section */}
                <div className="relative overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Success Story
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                    <div className="flex mr-2">
                      {renderStars(story.rating)}
                    </div>
                    <span className="text-white text-sm">{story.duration}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{story.name}</h3>
                    <p className="text-purple-600 font-semibold text-lg">{story.business}</p>
                  </div>

                  {/* Location & Industry */}
                  <div className="flex items-center justify-between text-gray-600 mb-4 text-sm">
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="mr-2 text-purple-500" />
                      {story.location}
                    </div>
                    <div className="flex items-center">
                      <FaIndustry className="mr-2 text-blue-500" />
                      {story.industry}
                    </div>
                  </div>

                  {/* Quote Section */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 mb-6 border border-purple-100">
                    <FaQuoteLeft className="text-purple-500 mb-2 text-lg" />
                    <p className="text-gray-700 leading-relaxed text-sm">"{story.story}"</p>
                  </div>

                  {/* Transformation Timeline */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-3">
                      <div className="text-red-600 font-semibold text-sm">Before</div>
                      <div className="text-gray-700 text-sm">{story.before}</div>
                    </div>
                    <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-3">
                      <div className="text-green-600 font-semibold text-sm">After</div>
                      <div className="text-gray-700 text-sm">{story.after}</div>
                    </div>
                    <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3">
                      <div className="text-blue-600 font-semibold text-sm">Impact</div>
                      <div className="text-gray-700 text-sm">{story.impact}</div>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full mt-6 bg-gradient-to-r from-purple-800 to-purple-900 text-white py-3 rounded-xl font-semibold hover:from-purple-900 hover:to-black transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group">
                    Read Full Story <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-r from-purple-700 via-blue-500 to-cyan-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-white/30">
            <FaLightbulb className="text-yellow-300 mr-2" />
            <span className="text-sm font-semibold">Your Success Awaits</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl sm:text-2xl mb-10 text-blue-100 max-w-3xl mx-auto">
            Join thousands of Ethiopian women who have transformed their lives through empowerment, training, and opportunity
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center"
            >
              Start Your Journey <FaRocket className="ml-3" />
            </Link>
            <Link
              to="/consulting-guidance"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300 transform hover:scale-105 flex items-center"
            >
              Get Guidance <FaArrowRight className="ml-3" />
            </Link>
          </div>
          <p className="mt-8 text-blue-200 text-sm">
            Over 85% of our participants achieve their business goals within 2 years
          </p>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;