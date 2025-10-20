// src/pages/programs/EducationTraining.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaLaptop, FaBook, FaUserGraduate } from 'react-icons/fa';

const EducationTraining = () => {
  const programs = [
    {
      icon: <FaGraduationCap className="text-4xl" />,
      title: "Scholarships",
      description: "Financial support for girls and women pursuing education"
    },
    {
      icon: <FaLaptop className="text-4xl" />,
      title: "Digital Literacy",
      description: "Computer skills and technology training programs"
    },
    {
      icon: <FaBook className="text-4xl" />,
      title: "Vocational Training",
      description: "Skills development for employment and entrepreneurship"
    },
    {
      icon: <FaUserGraduate className="text-4xl" />,
      title: "Adult Education",
      description: "Literacy and continuing education for women of all ages"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Education & Training</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Unlocking potential through quality education and skills development for Ethiopian women
          </p>
        </div>
      </section>

      {/* Program Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Empowering Through Education</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our Education & Training program provides comprehensive educational opportunities 
                and skills development for women and girls across Ethiopia, breaking down barriers 
                to education and creating pathways to success.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-6">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Program Focus Areas</h3>
                <ul className="space-y-2 text-blue-700">
                  <li>• Scholarships for primary to university education</li>
                  <li>• Vocational and technical skills training</li>
                  <li>• Digital literacy and technology skills</li>
                  <li>• Adult education and literacy programs</li>
                  <li>• Career guidance and placement services</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=500"
                alt="Education"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Education Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Scholarships Awarded</span>
                  <span className="font-bold text-blue-600">3,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Vocational Graduates</span>
                  <span className="font-bold text-blue-600">8,500+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Digital Literacy</span>
                  <span className="font-bold text-blue-600">12,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Schools Supported</span>
                  <span className="font-bold text-blue-600">150+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Education Programs</h2>
            <p className="text-xl text-gray-600">Comprehensive educational opportunities for all ages</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="text-center p-6 bg-gradient-to-br from-blue-50 to-red-50 rounded-2xl">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Transform Your Future Through Education</h2>
          <p className="text-xl mb-8">
            Access educational opportunities and develop skills for a brighter future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/apply"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Apply Now
            </Link>
            <Link
              to="/programs"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition-all duration-300 transform hover:scale-105"
            >
              Explore Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationTraining;