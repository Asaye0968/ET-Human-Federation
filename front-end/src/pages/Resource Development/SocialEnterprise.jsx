// src/pages/resource/SocialEnterprise.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBuilding, FaStore, FaUtensils, FaPalette, FaChartLine, FaUsers, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import { FaCheck, FaCircle, FaArrowRight, FaStar } from 'react-icons/fa';

const SocialEnterprise = () => {
  const enterprises = [
    {
      icon: <FaBuilding className="text-4xl" />,
      title: "Ethiopian Women Federation Building",
      description: "Commercial office space and conference facilities supporting women-led businesses",
      features: ["Office Rentals", "Conference Hall", "Business Incubator", "Training Facilities"],
      revenue: "ETB 3.2M annual",
      employees: "25 women employed"
    },
    {
      icon: <FaStore className="text-4xl" />,
      title: "Jomo Market Center",
      description: "Modern retail marketplace for women entrepreneurs and artisans",
      features: ["Retail Stalls", "Exhibition Space", "Product Display", "Market Access"],
      revenue: "ETB 4.8M annual",
      employees: "45 women employed"
    },
    {
      icon: <FaPalette className="text-4xl" />,
      title: "Enku Gallery and Restaurant",
      description: "Cultural hub combining Ethiopian art exhibition with traditional cuisine",
      features: ["Art Gallery", "Traditional Restaurant", "Cultural Events", "Artisan Showcase"],
      revenue: "ETB 5.1M annual",
      employees: "35 women employed"
    },
    {
      icon: <FaUtensils className="text-4xl" />,
      title: "Addis Ababa Restaurant",
      description: "Premium dining experience featuring authentic Ethiopian dishes",
      features: ["Fine Dining", "Catering Services", "Cooking Classes", "Cultural Experience"],
      revenue: "ETB 6.3M annual",
      employees: "40 women employed"
    }
  ];

  const enterpriseDetails = [
    {
      name: "EWF Building",
      location: "Addis Ababa City Center",
      established: "2015",
      capacity: "15,000 sq ft",
      services: ["Office Spaces", "Meeting Rooms", "Training Centers", "Business Support"],
      contact: "+251 11 234 5678",
      email: "building@ewf.org"
    },
    {
      name: "Jomo Market Center",
      location: "Bole District, Addis Ababa",
      established: "2018",
      capacity: "120 vendor stalls",
      services: ["Retail Spaces", "Storage Facilities", "Marketing Support", "Business Training"],
      contact: "+251 11 234 5679",
      email: "jomomarket@ewf.org"
    },
    {
      name: "Enku Gallery & Restaurant",
      location: "Old Airport Area, Addis Ababa",
      established: "2019",
      capacity: "200 guests",
      services: ["Fine Dining", "Art Exhibitions", "Event Hosting", "Cultural Programs"],
      contact: "+251 11 234 5680",
      email: "enku@ewf.org"
    },
    {
      name: "Addis Ababa Restaurant",
      location: "Kazanches, Addis Ababa",
      established: "2020",
      capacity: "150 guests",
      services: ["Traditional Cuisine", "Catering", "Cooking Workshops", "Private Events"],
      contact: "+251 11 234 5681",
      email: "addisrestaurant@ewf.org"
    }
  ];

  const impactStats = [
    { number: "4", label: "Social Enterprises" },
    { number: "145+", label: "Women Employed" },
    { number: "ETB 19.4M", label: "Annual Revenue" },
    { number: "3,000+", label: "Beneficiaries Served" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20"
        style={{
          backgroundImage: `url(' https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=500')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Social Enterprise</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Sustainable business initiatives empowering Ethiopian women through economic opportunities
          </p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Social Enterprise */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Revenue for Empowerment</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our social enterprises generate sustainable revenue while creating meaningful employment 
                opportunities for Ethiopian women. Each enterprise is designed to be commercially viable 
                while fulfilling our mission of women's economic empowerment.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-6 border-l-4 border-blue-500">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Enterprise Benefits</h3>
             <ul className="space-y-2 text-blue-700">
  <li className="flex items-center gap-2">
    <FaCheck className="text-green-500 flex-shrink-0" />
    Sustainable funding for women's empowerment programs
  </li>
  <li className="flex items-center gap-2">
    <FaCheck className="text-green-500 flex-shrink-0" />
    Direct employment opportunities for women
  </li>
  <li className="flex items-center gap-2">
    <FaCheck className="text-green-500 flex-shrink-0" />
    Skills development and career advancement
  </li>
</ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80"
                alt="Social Enterprise Impact"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Financial Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Annual Revenue</span>
                  <span className="font-bold text-blue-600">ETB 19.4M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reinvestment in Programs</span>
                  <span className="font-bold text-blue-600">ETB 8.2M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Women Entrepreneurs Supported</span>
                  <span className="font-bold text-blue-600">280+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Training Programs Funded</span>
                  <span className="font-bold text-blue-600">15+ annually</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Portfolio */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Our Enterprise Portfolio</h2>
            <p className="text-xl text-gray-600">Diverse businesses creating social and economic impact</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {enterprises.map((enterprise, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                      {enterprise.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-gray-800">{enterprise.title}</h3>
                      <p className="text-gray-600 mb-4">{enterprise.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-sm text-gray-500">Annual Revenue</div>
                          <div className="font-bold text-blue-600">{enterprise.revenue}</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-sm text-gray-500">Employment</div>
                          <div className="font-bold text-blue-600">{enterprise.employees}</div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Key Features:</h4>
                        <div className="flex flex-wrap gap-2">
                          {enterprise.features.map((feature, idx) => (
                            <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Details */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Enterprise Locations & Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {enterpriseDetails.map((enterprise, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-blue-500 hover:shadow-xl transition-all duration-300">
                <h3 className="text-xl font-bold mb-4 text-gray-800">{enterprise.name}</h3>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <FaMapMarkerAlt className="text-blue-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-600">{enterprise.location}</span>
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

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2 text-sm">Services:</h4>
                  <div className="space-y-1">
                    {enterprise.services.map((service, idx) => (
                      <div key={idx} className="text-sm text-gray-600">• {service}</div>
                    ))}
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

                <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-300">
                  Visit Enterprise
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunity */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Support Our Growth</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Invest in our social enterprises and help create more economic opportunities for Ethiopian women.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* <Link
              to="/investment-opportunities"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Investment Opportunities
            </Link> */}
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              Become a Partner
            </Link>
            <Link
              to="/vision"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              Visit Our vision
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SocialEnterprise;