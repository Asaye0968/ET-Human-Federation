// src/pages/resource/SocialEnterprise.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaStore, FaUtensils, FaPalette, FaChartLine, FaUsers, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheck, FaArrowRight, FaStar, FaHandHoldingHeart, FaSeedling, FaCoffee, FaHandshake } from 'react-icons/fa';

const SocialEnterprise = () => {
  const enterprises = [
    {
      icon: <FaBuilding className="text-3xl" />,
      title: "EWF Commercial Complex",
      description: "Modern office spaces and business incubation center supporting women entrepreneurs with premium facilities and networking opportunities.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=500&q=80",
      features: ["Premium Office Spaces", "Conference Facilities", "Business Incubation", "Networking Events"],
      revenue: "ETB 3.2M annual",
      employees: "25 women employed",
      impact: "50+ startups supported",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaStore className="text-3xl" />,
      title: "Jomo Women's Market",
      description: "Vibrant marketplace showcasing Ethiopian women artisans and entrepreneurs with modern retail spaces and exhibition areas.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=500&q=80",
      features: ["Artisan Stalls", "Exhibition Hall", "Retail Training", "Market Access"],
      revenue: "ETB 4.8M annual",
      employees: "45 women employed",
      impact: "120+ vendors hosted",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaPalette className="text-3xl" />,
      title: "Enku Cultural Hub",
      description: "Premier destination combining Ethiopian art, culture, and cuisine with gallery spaces and traditional dining experiences.",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80",
      features: ["Art Gallery", "Fine Dining", "Cultural Events", "Artisan Workshops"],
      revenue: "ETB 5.1M annual",
      employees: "35 women employed",
      impact: "200+ artists featured",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <FaUtensils className="text-3xl" />,
      title: "Addis Heritage Restaurant",
      description: "Award-winning restaurant offering authentic Ethiopian cuisine with modern culinary techniques and cultural storytelling.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=500&q=80",
      features: ["Traditional Cuisine", "Catering Services", "Cooking Classes", "Private Events"],
      revenue: "ETB 6.3M annual",
      employees: "40 women employed",
      impact: "15,000+ guests served",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const enterpriseDetails = [
    {
      name: "EWF Commercial Complex",
      location: "Bole District, Addis Ababa",
      established: "2015",
      capacity: "15,000 sq ft",
      services: ["Office Rentals", "Meeting Rooms", "Business Incubation", "Networking Events"],
      contact: "+251 11 234 5678",
      email: "complex@ewf.org",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Jomo Women's Market",
      location: "Kirkos District, Addis Ababa",
      established: "2018",
      capacity: "120 vendor stalls",
      services: ["Retail Spaces", "Storage Facilities", "Marketing Support", "Business Training"],
      contact: "+251 11 234 5679",
      email: "jomomarket@ewf.org",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Enku Cultural Hub",
      location: "Old Airport Area, Addis Ababa",
      established: "2019",
      capacity: "200 guests",
      services: ["Fine Dining", "Art Exhibitions", "Event Hosting", "Cultural Programs"],
      contact: "+251 11 234 5680",
      email: "enku@ewf.org",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Addis Heritage Restaurant",
      location: "Kazanches, Addis Ababa",
      established: "2020",
      capacity: "150 guests",
      services: ["Traditional Cuisine", "Catering", "Cooking Workshops", "Private Events"],
      contact: "+251 11 234 5681",
      email: "addisrestaurant@ewf.org",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=300&q=80"
    }
  ];

  const impactStats = [
    { number: "4", label: "Successful Enterprises", icon: FaBuilding },
    { number: "145+", label: "Women Employed", icon: FaUsers },
    { number: "ETB 19.4M", label: "Annual Revenue", icon: FaChartLine },
    { number: "3,000+", label: "Lives Impacted", icon: FaHandHoldingHeart }
  ];

  const growthMetrics = [
    { year: "2020", revenue: "12.5M", employees: "85", enterprises: "3" },
    { year: "2021", revenue: "15.2M", employees: "110", enterprises: "3" },
    { year: "2022", revenue: "17.8M", employees: "130", enterprises: "4" },
    { year: "2023", revenue: "19.4M", employees: "145", enterprises: "4" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 pt-2">
      {/* Hero Section */}
      <section 
        className="relative py-24 text-white overflow-hidden"
        style={{
          backgroundImage: ` url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FaHandshake className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl text-shadow-lg lg:text-6xl font-bold mb-6 leading-tight">
            Social Enterprise Portfolio
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            Sustainable business initiatives creating economic empowerment and social impact for Ethiopian women
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {impactStats.slice(0, 3).map((stat, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-bold text-lg">{stat.number}</span>
                <span className="text-sm block">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="text-2xl" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Portfolio - Modern Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Enterprise Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Diverse businesses creating sustainable social impact while generating revenue for women's empowerment programs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {enterprises.map((enterprise, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 relative overflow-hidden">
                    <img
                      src={enterprise.image}
                      alt={enterprise.title}
                      className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute top-4 left-4 bg-gradient-to-r ${enterprise.color} text-white px-3 py-1 rounded-full font-bold text-sm`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${enterprise.color} rounded-xl flex items-center justify-center text-white`}>
                        {enterprise.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{enterprise.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{enterprise.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <div className="text-xs text-gray-500 mb-1">Annual Revenue</div>
                        <div className="font-bold text-blue-600 text-sm">{enterprise.revenue}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 text-center">
                        <div className="text-xs text-gray-500 mb-1">Employment</div>
                        <div className="font-bold text-green-600 text-sm">{enterprise.employees}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-700 mb-2 text-sm">Key Features:</h4>
                      <div className="flex flex-wrap gap-2">
                        {enterprise.features.map((feature, idx) => (
                          <span key={idx} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-lg text-xs font-medium">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="text-xs text-green-800 font-semibold">Social Impact: {enterprise.impact}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Growth Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Steady growth in revenue, employment, and social impact over the years
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {growthMetrics.map((metric, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border border-gray-200 group-hover:border-blue-300 transition-all duration-300">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">{metric.year}</div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Revenue:</span>
                      <span className="font-semibold">{metric.revenue} ETB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Employees:</span>
                      <span className="font-semibold">{metric.employees}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Enterprises:</span>
                      <span className="font-semibold">{metric.enterprises}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Locations */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Visit Our Enterprises
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience our social enterprises firsthand and support women's economic empowerment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {enterpriseDetails.map((enterprise, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className="h-40 overflow-hidden">
                  <img
                    src={enterprise.image}
                    alt={enterprise.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{enterprise.name}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2">
                      <FaMapMarkerAlt className="text-blue-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{enterprise.location}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Established:</span>
                      <span className="font-semibold">{enterprise.established}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Capacity:</span>
                      <span className="font-semibold">{enterprise.capacity}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <FaPhone className="text-blue-500" />
                      <span>{enterprise.contact}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <FaEnvelope className="text-blue-500" />
                      <span className="truncate">{enterprise.email}</span>
                    </div>
                  </div>

                  <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105">
                    Plan Your Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Invest in Women's Economic Empowerment
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Join us in creating sustainable economic opportunities for Ethiopian women through our growing portfolio of social enterprises.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
Get intouch              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Learn About Our Impact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SocialEnterprise;