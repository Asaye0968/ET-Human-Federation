// src/pages/programs/LegalAid.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBalanceScale, FaGavel, FaUserShield, FaHandsHelping } from 'react-icons/fa';

const LegalAid = () => {
  const services = [
    {
      icon: <FaBalanceScale className="text-4xl" />,
      title: "Legal Counseling",
      description: "Professional legal advice and guidance for women's rights issues"
    },
    {
      icon: <FaGavel className="text-4xl" />,
      title: "Court Representation",
      description: "Legal representation in family, property, and civil cases"
    },
    {
      icon: <FaUserShield className="text-4xl" />,
      title: "Rights Protection",
      description: "Protection against discrimination, violence, and injustice"
    },
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Support Services",
      description: "Counseling and support for women facing legal challenges"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Legal Aid & Support</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Protecting women's rights and ensuring access to justice for all Ethiopian women
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Justice and Protection</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our Legal Aid & Support program provides comprehensive legal services to protect 
                women's rights, ensure access to justice, and combat discrimination and violence 
                against women in Ethiopia.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Free legal counseling and representation</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Rights education and awareness campaigns</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Support for victims of gender-based violence</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-indigo-500 rounded-full mr-4"></div>
                  <span className="text-gray-700">Advocacy for policy reform and legal protection</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500"
                alt="Legal Aid"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Legal Impact</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">5,000+</div>
                  <div className="text-gray-600">Cases Handled</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">10,000+</div>
                  <div className="text-gray-600">Women Assisted</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-indigo-600">200+</div>
                  <div className="text-gray-600">Legal Workshops</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">50+</div>
                  <div className="text-gray-600">Communities Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Legal Services</h2>
            <p className="text-xl text-gray-600">Comprehensive legal support and protection</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-600">24/7 Emergency Support</h2>
          <p className="text-xl text-blue-600 mb-8">
            If you need immediate legal assistance or are in danger, contact our emergency hotline
          </p>
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md mx-auto">
            <div className="text-3xl font-bold text-blue-600 mb-4">+251 900 123 456</div>
            <p className="text-gray-600 mb-4">Available 24 hours, 7 days a week</p>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-500 transition-all duration-300">
              Call Now
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Know Your Rights, Get Support</h2>
          <p className="text-xl mb-8">
            Access free legal services and protect your rights with our support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Get Legal Help
            </Link>
            <Link
              to="/resources"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 transform hover:scale-105"
            >
              Legal Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalAid;