// src/pages/economic/TrainingOpportunities.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaLaptop, FaUserTie, FaSeedling, FaUtensils, FaHandsHelping } from 'react-icons/fa';
import img from '../../assets/r3.jpg'
import img1 from '../../assets/r6.jpg'

import img2 from '../../assets/r8.jpg'
import img3 from '../../assets/r9.jpg'
import img4 from '../../assets/r27.jpg'
import img5 from '../../assets/slide11.jpg'
import img6 from '../../assets/r12.jpg'


const TrainingOpportunities = () => {
  const trainingPrograms = [
    {
      icon: <FaUserTie className="text-4xl" />,
      title: "Entrepreneurship Development",
      description: "Comprehensive business training for women entrepreneurs",
      duration: "3 Months",
      level: "Beginner to Advanced",
      locations: ["Addis Ababa", "Dire Dawa", "Hawassa", "Bahir Dar"],
      image: img
    },
    {
      icon: <FaLaptop className="text-4xl" />,
      title: "Digital Literacy",
      description: "Essential computer and technology skills training",
      duration: "2 Months",
      level: "All Levels",
      locations: ["Addis Ababa", "Mekele", "Jimma", "Adama"],
      image: img1
    },
    {
      icon: <FaSeedling className="text-4xl" />,
      title: "Agricultural Training",
      description: "Modern farming techniques and agribusiness management",
      duration: "4 Months",
      level: "Beginner",
      locations: ["Oromia", "Amhara", "SNNPR", "Tigray"],
      image: img2
    },
    {
      icon: <FaUtensils className="text-4xl" />,
      title: "Food Processing",
      description: "Value addition and food processing techniques",
      duration: "3 Months",
      level: "Intermediate",
      locations: ["Addis Ababa", "Hawassa", "Bahir Dar", "Gondar"],
      image: img3
    },
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Leadership Skills",
      description: "Community leadership and management training",
      duration: "2 Months",
      level: "Intermediate",
      locations: ["All Regional Capitals"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    },
    {
      icon: <FaGraduationCap className="text-4xl" />,
      title: "Vocational Skills",
      description: "Handicrafts, tailoring, and traditional crafts",
      duration: "6 Months",
      level: "Beginner",
      locations: ["Addis Ababa", "Dire Dawa", "Harar", "Assosa"],
      image: img6
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Training Opportunities</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Empowering Ethiopian women through skills development and capacity building
          </p>
        </div>
      </section>

      {/* Training Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Skills for Success</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our comprehensive training programs are designed to equip Ethiopian women with 
                practical skills and knowledge for economic independence. From entrepreneurship 
                to digital literacy, we provide hands-on training that transforms lives and 
                communities.
              </p>
              <div className="bg-blue-50 rounded-2xl p-6 mb-6 border-l-4 border-blue-500">
                <h3 className="text-xl font-bold mb-3 text-blue-800">Training Benefits</h3>
                <ul className="space-y-2 text-blue-700">
                  <li>• Free or subsidized training programs</li>
                  <li>• Practical, hands-on learning approach</li>
                  <li>• Job placement assistance</li>
                  <li>• Business startup support</li>
                  <li>• Nationwide training centers</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img4}
                alt="Women Training"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Training Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Women Trained</span>
                  <span className="font-bold text-blue-600">15,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Training Programs</span>
                  <span className="font-bold text-blue-600">25+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-bold text-blue-600">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Regional Centers</span>
                  <span className="font-bold text-blue-600">12</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Available Training Programs</h2>
            <p className="text-xl text-gray-600">Choose from our diverse range of skill development programs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <img 
                  src={program.image} 
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mr-4">
                      {program.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">{program.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Duration:</span>
                      <span className="font-semibold">{program.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Level:</span>
                      <span className="font-semibold">{program.level}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-500">Locations: </span>
                      <span className="font-semibold">{program.locations.slice(0, 2).join(', ')} +{program.locations.length-2} more</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Journey Today</h2>
          <p className="text-xl mb-8">
            Acquire new skills and unlock your potential for economic independence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Apply for Training
            </Link>
            <Link
              to="/success-stories"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              View Success Stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrainingOpportunities;