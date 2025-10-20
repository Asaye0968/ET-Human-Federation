// src/pages/news/Milestones.js
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaTrophy, 
  FaUsers, 
  FaChartLine, 
  FaHandshake, 
  FaAward, 
  FaStar,
  FaCrown,
  FaMedal,
  FaShieldAlt,
  FaGlobe,
  FaRibbon,
  FaGem,
  FaLightbulb,
  FaHeart,
  FaArrowRight
} from 'react-icons/fa';

const Milestones = () => {
  const milestones = [
    {
      year: "2024",
      achievements: [
        {
          title: "Reached 50,000 Women",
          description: "Milestone achievement in empowering women across Ethiopia",
          icon: <FaUsers className="text-2xl sm:text-3xl" />,
          impact: "50,000+ women directly impacted",
          category: "Impact"
        },
        {
          title: "National Expansion",
          description: "Opened new regional offices in all 11 regions",
          icon: <FaChartLine className="text-2xl sm:text-3xl" />,
          impact: "100% regional coverage achieved",
          category: "Growth"
        },
        {
          title: "International Recognition",
          description: "Awarded for excellence in women empowerment",
          icon: <FaAward className="text-2xl sm:text-3xl" />,
          impact: "Global recognition received",
          category: "Recognition"
        }
      ]
    },
    {
      year: "2023",
      achievements: [
        {
          title: "Digital Transformation",
          description: "Launched comprehensive digital learning platform",
          icon: <FaStar className="text-2xl sm:text-3xl" />,
          impact: "10,000+ digital users",
          category: "Innovation"
        },
        {
          title: "Major Partnerships",
          description: "Signed MoUs with 15 international organizations",
          icon: <FaHandshake className="text-2xl sm:text-3xl" />,
          impact: "15 new global partnerships",
          category: "Partnership"
        }
      ]
    },
    {
      year: "2022",
      achievements: [
        {
          title: "Policy Influence",
          description: "Successfully advocated for women-friendly policies",
          icon: <FaTrophy className="text-2xl sm:text-3xl" />,
          impact: "5 policy changes implemented",
          category: "Advocacy"
        },
        {
          title: "Enterprise Growth",
          description: "Supported 2,000 women-led businesses",
          icon: <FaChartLine className="text-2xl sm:text-3xl" />,
          impact: "ETB 50M in business revenue",
          category: "Economic"
        }
      ]
    },
    {
      year: "2021",
      achievements: [
        {
          title: "COVID-19 Response",
          description: "Provided emergency support during pandemic",
          icon: <FaUsers className="text-2xl sm:text-3xl" />,
          impact: "25,000 families supported",
          category: "Humanitarian"
        },
        {
          title: "Training Excellence",
          description: "Trained 15,000 women in various skills",
          icon: <FaAward className="text-2xl sm:text-3xl" />,
          impact: "85% employment rate",
          category: "Education"
        }
      ]
    },
    {
      year: "2020",
      achievements: [
        {
          title: "Organization Founded",
          description: "Ethiopian Women Federation officially established",
          icon: <FaStar className="text-2xl sm:text-3xl" />,
          impact: "Foundation laid for growth",
          category: "Foundation"
        }
      ]
    }
  ];

  const impactStats = [
    { number: "50,000+", label: "Women Empowered", icon: <FaUsers /> },
    { number: "2,000+", label: "Businesses Supported", icon: <FaChartLine /> },
    { number: "15,000+", label: "Women Trained", icon: <FaAward /> },
    { number: "100+", label: "Communities Reached", icon: <FaHandshake /> },
    { number: "25+", label: "Partner Organizations", icon: <FaStar /> },
    { number: "11", label: "Regional Offices", icon: <FaTrophy /> }
  ];

  const awards = [
    {
      award: "Excellence in Women Empowerment",
      organization: "African Union",
      year: "2024",
      icon: <FaCrown className="text-3xl sm:text-4xl" />,
      color: "from-yellow-500 to-orange-500",
      bgColor: "from-yellow-50 to-orange-50"
    },
    {
      award: "Best NGO in Ethiopia",
      organization: "Ethiopian Government",
      year: "2023",
      icon: <FaMedal className="text-3xl sm:text-4xl" />,
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-50"
    },
    {
      award: "Innovation in Education",
      organization: "UN Women",
      year: "2022",
      icon: <FaRibbon className="text-3xl sm:text-4xl" />,
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-50 to-pink-50"
    },
    {
      award: "Community Impact Award",
      organization: "International Development",
      year: "2021",
      icon: <FaGem className="text-3xl sm:text-4xl" />,
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-50 to-emerald-50"
    },
    {
      award: "Leadership Excellence",
      organization: "Women in Development",
      year: "2020",
      icon: <FaShieldAlt className="text-3xl sm:text-4xl" />,
      color: "from-red-500 to-rose-500",
      bgColor: "from-red-50 to-rose-50"
    },
    {
      award: "Global Partnership",
      organization: "International Alliance",
      year: "2019",
      icon: <FaGlobe className="text-3xl sm:text-4xl" />,
      color: "from-indigo-500 to-blue-500",
      bgColor: "from-indigo-50 to-blue-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 pt-2">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900 via-blue-800 to-pink-700 text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 text-purple-50  bg-clip-text text-transparent">
            Our Milestones
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-4">
            Celebrating years of impact and achievements in empowering Ethiopian women
          </p>
          <Link
            to="/about"
            className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl text-sm sm:text-base"
          >
            Explore Our Journey <FaArrowRight className="ml-2 sm:ml-3" />
          </Link>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              By The Numbers
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Our journey of impact in empowering Ethiopian women through measurable achievements
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {impactStats.map((stat, index) => (
              <div key={index} className="group text-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-blue-100">
                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {stat.icon}
                </div>
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">{stat.number}</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-8 sm:mb-16 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent px-4">
            Our Journey Through Years
          </h2>
          
          <div className="relative">
            {/* Vertical Line - Hidden on mobile, visible on medium+ */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-400 to-blue-400 h-full shadow-lg"></div>

            {/* Milestones */}
            <div className="space-y-8 sm:space-y-16">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  {/* Year Marker */}
                  <div className="flex justify-center mb-6 sm:mb-0">
                    <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-lg sm:text-xl shadow-2xl transform hover:scale-105 transition-all duration-300 inline-block">
                      {milestone.year}
                    </div>
                  </div>

                  {/* Content - Stack on mobile, side-by-side on desktop */}
                  <div className="md:flex md:items-center md:space-x-8">
                    {/* Spacer for desktop layout */}
                    <div className="hidden md:block md:w-1/2"></div>
                    
                    {/* Content Card */}
                    <div className="md:w-1/2">
                      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-xl p-6 sm:p-8 border border-purple-100">
                        <div className="grid grid-cols-1 gap-4 sm:gap-6">
                          {milestone.achievements.map((achievement, achievementIndex) => (
                            <div key={achievementIndex} className="group bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-lg transition-all duration-300 border border-blue-100">
                              <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl sm:rounded-2xl flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                  {achievement.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2 sm:mb-3">
                                    <h3 className="font-bold text-gray-800 text-base sm:text-lg leading-tight">{achievement.title}</h3>
                                    <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium w-fit">
                                      {achievement.category}
                                    </span>
                                  </div>
                                  <p className="text-gray-600 text-sm mb-2 sm:mb-3 leading-relaxed">{achievement.description}</p>
                                  <p className="text-blue-600 text-sm font-semibold flex items-center">
                                    <FaStar className="text-yellow-500 mr-2 flex-shrink-0" />
                                    <span>{achievement.impact}</span>
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent px-4">
              Awards & Recognition
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
              Celebrating excellence and recognition from prestigious organizations worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {awards.map((award, index) => (
              <div key={index} className="group text-center bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${award.color} rounded-xl sm:rounded-2xl flex items-center justify-center text-white mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {award.icon}
                </div>
                
                <h3 className="font-bold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-lg leading-tight group-hover:text-purple-600 transition-colors duration-300">
                  {award.award}
                </h3>
                
                <div className={`bg-gradient-to-r ${award.bgColor} rounded-lg sm:rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 border`}>
                  <p className="text-purple-600 font-semibold text-xs sm:text-sm mb-1">{award.organization}</p>
                  <p className="text-gray-500 text-xs">{award.year}</p>
                </div>
                
                <div className="flex justify-center space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-xs sm:text-sm" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-purple-900 via-blue-800 to-cyan-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            Our Vision for the Future
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-10 text-blue-100 max-w-3xl mx-auto px-4">
            Building on our achievements, we aim to empower 100,000 more Ethiopian women by 2030 through innovative programs and expanded partnerships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Link
              to="/about"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center justify-center text-sm sm:text-base w-full sm:w-auto"
            >
              Learn About Our Vision <FaRibbon className="ml-2 sm:ml-3" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold hover:bg-white hover:text-purple-900 transition-all duration-300 transform hover:scale-105 flex items-center justify-center text-sm sm:text-base w-full sm:w-auto"
            >
              Join Our Mission <FaHandshake className="ml-2 sm:ml-3" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Milestones;