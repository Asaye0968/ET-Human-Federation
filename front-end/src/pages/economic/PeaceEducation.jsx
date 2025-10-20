import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaBook,
  FaGraduationCap,
  FaUsers,
  FaLaptop,
  FaHandsHelping,
  FaTree,
  FaCheckCircle
} from 'react-icons/fa';
import img from '../../assets/r26.jpg';

const PeaceEducation = () => {
  const resources = [
    {
      icon: <FaBook className="text-4xl" />,
      title: "Curriculum Development",
      description: "Educational frameworks empowering women and youth through peace values."
    },
    {
      icon: <FaGraduationCap className="text-4xl" />,
      title: "Leadership Training",
      description: "Programs building leadership capacity for Ethiopian women and girls."
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Community Engagement",
      description: "Mobilizing communities to strengthen gender equality and social harmony."
    },
    {
      icon: <FaLaptop className="text-4xl" />,
      title: "Digital Learning",
      description: "Accessible online courses for capacity building and advocacy skills."
    },
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Mentorship Networks",
      description: "Connecting young women with mentors for professional and personal growth."
    },
    {
      icon: <FaTree className="text-4xl" />,
      title: "Environmental Awareness",
      description: "Programs integrating peace, sustainability, and gender-sensitive practices."
    }
  ];

  const upcomingEvents = [
    {
      title: "Women Leadership Forum",
      date: "2025-02-20",
      location: "Addis Ababa",
      participants: "Women Leaders, Activists"
    },
    {
      title: "Youth Empowerment Workshop",
      date: "2025-03-10",
      location: "Hawassa",
      participants: "Students, Community Leaders"
    },
    {
      title: "Community Advocacy Summit",
      date: "2025-04-05",
      location: "Bahir Dar",
      participants: "Civil Society Representatives"
    }
  ];

  const features = [
    "Culturally inclusive Ethiopian context",
    "Empowerment through education and advocacy",
    "Programs in multiple local languages",
    "Community-based, participatory learning",
    "Accessible and inclusive for all women"
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-r from-purple-50 to-blue-50 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6  drop-shadow-lg">
            Women Empowerment & Education Hub
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Building peace, leadership, and equality through knowledge and collaboration.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                Empowering Women Through Knowledge
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                The Ethiopian Women Federation promotes peace and empowerment through inclusive 
                education, community engagement, and sustainable development initiatives that 
                strengthen leadership and equality across the nation.
              </p>

              <div className="bg-purple-50 rounded-2xl p-6 mb-6 border-l-4 border-purple-600">
                <h3 className="text-xl font-bold mb-3 text-purple-800">Our Core Values</h3>
                <ul className="space-y-3 text-purple-700">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheckCircle className="text-purple-600 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img}
                alt="Women Empowerment"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Federation Impact</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Active Programs</span>
                  <span className="font-bold text-purple-600">120+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Women Reached</span>
                  <span className="font-bold text-purple-600">50,000+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Regions Covered</span>
                  <span className="font-bold text-purple-600">14</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Partnerships</span>
                  <span className="font-bold text-purple-600">30+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Programs & Initiatives</h2>
            <p className="text-xl text-gray-600">Empowering women and fostering peace nationwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center  text-white mb-4 justify-items-center">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{resource.title}</h3>
                <p className="text-gray-600 mb-4">{resource.description}</p>

                {/* Ethiopian Women Federation specific info */}
                <div className="space-y-2 text-sm mt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Focus Area:</span>
                    <span className="font-semibold text-purple-600">Women’s Empowerment</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Target Group:</span>
                    <span className="font-semibold text-purple-600">Girls & Community Leaders</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Program Type:</span>
                    <span className="font-semibold text-purple-600">Education & Advocacy</span>
                  </div>
                </div>

                <button className="w-full mt-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2.5 rounded-lg font-semibold shadow-md hover:shadow-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {/* <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Upcoming Empowerment Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-pink-600 hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-gray-800">{event.title}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-semibold">{event.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold text-pink-600">{event.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">For:</span>
                    <span className="font-semibold">{event.participants}</span>
                  </div>
                </div>
                <button className="w-full bg-pink-600 text-white py-2 rounded-lg font-semibold hover:bg-pink-700 transition-all duration-300">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-700 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Movement for Empowerment</h2>
          <p className="text-xl mb-8">
            Discover programs, training, and resources supporting women’s leadership and peace in Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/resource-library"
              className="bg-white text-pink-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explore Resources
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-pink-700 transition-all duration-300 transform hover:scale-105"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PeaceEducation;
