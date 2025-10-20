// pages/Home.js
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const features = [
    {
      icon: "🏛️",
      title: "Institutional Change",
      description: "Building strong organizational structures and transparent governance systems.",
      link: "/mission",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: "💼",
      title: "Economic Empowerment",
      description: "Providing training, resources, and opportunities for financial independence.",
      link: "/training-opportunities",
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: "🤝",
      title: "Partnership Development",
      description: "Creating meaningful collaborations for sustainable impact.",
      link: "/partners",
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: "🌱",
      title: "Resource Development",
      description: "Securing funding and resources to support our mission and programs.",
      link: "/local-donors",
      gradient: "from-orange-500 to-orange-600"
    },
    {
      icon: "📰",
      title: "News & Events",
      description: "Stay updated with our latest achievements and upcoming activities.",
      link: "/news",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: "⚙️",
      title: "Administration",
      description: "Efficient management and coordination of our operations.",
      link: "/admin",
      gradient: "from-gray-500 to-gray-600"
    }
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "10K+", label: "Women Empowered" },
    { number: "25+", label: "Partner Organizations" },
    { number: "14", label: "Regional Members" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white py-20 lg:py-32"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Empowering Women for a Better Tomorrow
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Building sustainable communities through education, economic empowerment, and institutional development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/training-opportunities" 
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Started
            </Link>
            <Link 
              to="/mission" 
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Focus Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dedicated to creating lasting change through comprehensive programs and initiatives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <Link 
                  to={feature.link}
                  className={`inline-block bg-gradient-to-r ${feature.gradient} text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition duration-300`}
                >
                  Explore
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="transform hover:scale-105 transition duration-300">
                <div className="text-5xl lg:text-6xl font-bold mb-2">{stat.number}</div>
                <div className="text-xl opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;