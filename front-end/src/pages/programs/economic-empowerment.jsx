import React from 'react';
import { Link } from 'react-router-dom';
import { FaBusinessTime, FaHandHoldingUsd, FaChartLine, FaUsers, FaGraduationCap } from 'react-icons/fa';

const EconomicEmpowerment = () => {
  const features = [
    {
      icon: <FaBusinessTime className="text-4xl" />,
      title: "Business Training",
      description: "Comprehensive entrepreneurship training covering business planning, marketing, and financial management"
    },
    {
      icon: <FaHandHoldingUsd className="text-4xl" />,
      title: "Startup Funding",
      description: "Access to microloans and grants to help women launch and grow their businesses"
    },
    {
      icon: <FaChartLine className="text-4xl" />,
      title: "Market Access",
      description: "Connecting women entrepreneurs with local and international market opportunities"
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Mentorship",
      description: "One-on-one guidance from successful business women and industry experts"
    }
  ];

  const successStories = [
    {
      name: "Alemtsehay",
      business: "Textile Enterprise",
      story: "Started with a small loan, now employs 15 women in her community"
    },
    {
      name: "Marta",
      business: "Agricultural Cooperative",
      story: "Transformed her family farm into a thriving cooperative supporting 50 families"
    },
    {
      name: "Hana",
      business: "Tech Startup",
      story: "Developed a mobile app connecting rural artisans with urban markets"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Women's Economic Empowerment</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Building financial independence and creating sustainable livelihoods for Ethiopian women
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Transforming Lives Through Economic Opportunity</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our Women's Economic Empowerment program provides comprehensive support to help women 
                start, grow, and sustain successful businesses. We believe that economic independence 
                is the foundation for gender equality and community development.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Business skills training and development</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Access to startup capital and funding</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Market linkage and networking opportunities</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Ongoing mentorship and support</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=500"
                alt="Women Entrepreneurs"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Program Impact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">5,000+</div>
                  <div className="text-gray-600">Women Trained</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">1,200+</div>
                  <div className="text-gray-600">Businesses Started</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">$2.5M+</div>
                  <div className="text-gray-600">Capital Deployed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">15,000+</div>
                  <div className="text-gray-600">Jobs Created</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Program Features</h2>
            <p className="text-xl text-gray-600">Comprehensive support for women entrepreneurs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600">Inspiring stories of women transforming their lives</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-300 rounded-full flex items-center justify-center text-white text-xl font-bold mb-4">
                  {story.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold mb-2">{story.name}</h3>
                <p className="text-purple-600 font-semibold mb-3">{story.business}</p>
                <p className="text-gray-600">{story.story}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Business?</h2>
          <p className="text-xl mb-8">
            Join our economic empowerment program and transform your entrepreneurial dreams into reality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/apply"
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EconomicEmpowerment;