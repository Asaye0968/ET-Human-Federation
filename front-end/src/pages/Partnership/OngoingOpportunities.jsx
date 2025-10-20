// src/pages/partnership/OngoingOpportunities.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaBriefcase, FaGraduationCap, FaHandsHelping, FaLightbulb, FaArrowRight, FaCalendarAlt, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import img from '../../assets/r29.jpg';

const OngoingOpportunities = () => {
  const opportunities = [
    {
      icon: <FaBriefcase className="text-2xl" />,
      title: "Program Coordinator",
      department: "Economic Empowerment",
      type: "Full-time",
      location: "Addis Ababa",
      deadline: "2024-03-15",
      description: "Lead and coordinate women empowerment programs across multiple regions."
    },
    {
      icon: <FaGraduationCap className="text-2xl" />,
      title: "Training Facilitator",
      department: "Education & Training",
      type: "Contract",
      location: "Regional Offices",
      deadline: "2024-03-20",
      description: "Deliver impactful training sessions on leadership and skill development."
    },
    {
      icon: <FaHandsHelping className="text-2xl" />,
      title: "Community Mobilizer",
      department: "Community Development",
      type: "Full-time",
      location: "Oromia Region",
      deadline: "2024-03-25",
      description: "Engage with local communities to promote women's participation."
    },
    {
      icon: <FaLightbulb className="text-2xl" />,
      title: "Monitoring & Evaluation",
      department: "Program Quality",
      type: "Full-time",
      location: "Addis Ababa",
      deadline: "2024-03-18",
      description: "Track program impact and ensure quality implementation."
    }
  ];

  const partnershipOpportunities = [
    {
      title: "Women Entrepreneurship Program",
      area: "Economic Empowerment",
      duration: "3 years",
      budget: "ETB 5,000,000",
      deadline: "2024-04-30",
      description: "Support women-led businesses with funding and mentorship programs."
    },
    {
      title: "Digital Literacy Initiative",
      area: "Education & Technology",
      duration: "2 years",
      budget: "ETB 3,500,000",
      deadline: "2024-04-15",
      description: "Bridge the digital divide for women in rural and urban areas."
    },
    {
      title: "Rural Women Health Program",
      area: "Health & Wellness",
      duration: "4 years",
      budget: "ETB 8,000,000",
      deadline: "2024-05-20",
      description: "Improve healthcare access and awareness for women in remote areas."
    }
  ];

  const handleApply = (opportunityType, title) => {
    // Navigate to contact page with pre-filled information
    const params = new URLSearchParams({
      interest: opportunityType,
      position: title,
      source: 'opportunities-page'
    });
    window.location.href = `/contact?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 pt-2">
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-800 text-white py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-700 to-pink-500 bg-clip-text text-transparent">
            Ongoing Opportunities
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto leading-relaxed mb-8">
            Join our mission to empower women across Ethiopia through meaningful careers and partnerships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
            >
              Get In Touch <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Opportunities Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Grow With Purpose
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Discover rewarding career opportunities and transformative partnership programs 
                designed to create lasting impact for women across Ethiopia. Join our movement 
                and be part of meaningful change.
              </p>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 mb-8 border-l-4 border-purple-500 shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-purple-800">Why Choose Us?</h3>
                <ul className="space-y-3 text-purple-700">
                  {[
                    "Transformative work impacting thousands of women",
                    "Continuous professional growth and development",
                    "Inclusive and collaborative work culture",
                    "Competitive compensation with comprehensive benefits",
                    "Nationwide presence with diverse regional opportunities"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-purple-100">
              <img
                src={img}
                alt="Career Opportunities"
                className="w-full h-64 object-cover rounded-2xl mb-6 shadow-md"
              />
              <h3 className="text-2xl font-bold mb-6 text-center text-purple-800">Our Impact</h3>
              <div className="space-y-4">
                {[
                  { label: "Current Openings", value: "12+", color: "text-purple-600" },
                  { label: "Partnership Programs", value: "8+", color: "text-pink-600" },
                  { label: "Regional Locations", value: "6+", color: "text-indigo-600" },
                  { label: "Team Members", value: "150+", color: "text-purple-600" }
                ].map((stat, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-purple-50 last:border-b-0">
                    <span className="text-gray-600 font-medium">{stat.label}</span>
                    <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Opportunities */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Current Job Openings
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join our dedicated team of professionals committed to women's empowerment
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {opportunities.map((job, index) => (
              <div key={index} className="group bg-gradient-to-br from-purple-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-purple-100">
                <div className="flex items-start mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mr-5 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {job.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{job.title}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{job.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">{job.department}</span>
                      <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">{job.type}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-gray-600">
                    <FaMapMarkerAlt className="mr-2 text-purple-500" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <FaCalendarAlt className="mr-2 text-pink-500" />
                    <span className="text-sm">Deadline: {job.deadline}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleApply('job', job.title)}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group"
                >
                  Apply Now
                  <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Partnership Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Collaborate with us to create sustainable impact through innovative programs
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {partnershipOpportunities.map((program, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-l-4 border-purple-500">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-purple-600 transition-colors duration-300">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{program.description}</p>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Focus Area:</span>
                    <span className="font-semibold text-purple-600">{program.area}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Duration:</span>
                    <span className="font-semibold text-gray-700">{program.duration}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 font-medium">Budget:</span>
                    <span className="font-semibold text-green-600">{program.budget}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600 font-medium">Proposal Deadline:</span>
                    <span className="font-semibold text-pink-600">{program.deadline}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleApply('partnership', program.title)}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group"
                >
                  Submit Proposal
                  <FaUsers className="ml-2 transform group-hover:scale-110 transition-transform duration-300" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-purple-100 max-w-3xl mx-auto">
            Join our team or partner with us to create lasting change for Ethiopian women and communities.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              to="/contact?interest=careers"
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-4 rounded-full font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center"
            >
              Explore Careers <FaBriefcase className="ml-3" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white hover:text-purple-500 transition-all duration-300 transform hover:scale-105 flex items-center"
            >
              Partnership Inquiry <FaHandsHelping className="ml-3" />
            </Link>
          </div>
          <p className="mt-8 text-purple-200">
            Have questions? <Link to="/contact" className="text-white font-semibold underline hover:text-pink-200 transition-colors">Contact us directly</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default OngoingOpportunities;