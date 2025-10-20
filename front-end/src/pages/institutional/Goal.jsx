// pages/institutional/Goal.js
import React from "react";
import { Link } from "react-router-dom";
import { FaBullseye, FaUsers, FaHandsHelping, FaGlobe, FaSchool, FaChartLine, FaShieldAlt, FaBalanceScale } from "react-icons/fa";
import img from '../../assets/r23.jpg'
const Goal = () => {
  const goals = [
    {
      icon: <FaBullseye className="text-4xl" />,
      title: "Gender Equality",
      description: "Advance equal rights and opportunities for women and girls across social, economic and political spaces.",
      targets: ["50% women in leadership", "Equal pay policies", "Gender-sensitive budgeting"]
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Inclusive Leadership",
      description: "Build women's leadership at community, regional, and national levels through training and mentorship.",
      targets: ["10,000 women leaders", "Mentorship programs", "Leadership incubators"]
    },
    {
      icon: <FaHandsHelping className="text-4xl" />,
      title: "Economic Empowerment",
      description: "Create pathways for income generation, vocational skills, and sustainable livelihoods for women.",
      targets: ["25,000 businesses", "Vocational training", "Market access programs"]
    },
    {
      icon: <FaGlobe className="text-4xl" />,
      title: "Policy Influence",
      description: "Advocate for laws, policies and budgets that protect women's rights and expand services.",
      targets: ["15 policy changes", "Legal reforms", "Budget allocations"]
    },
    {
      icon: <FaSchool className="text-4xl" />,
      title: "Education & Skills",
      description: "Increase access to quality education and lifelong learning opportunities for women and girls.",
      targets: ["100,000 educated", "Digital literacy", "STEM programs"]
    },
    {
      icon: <FaShieldAlt className="text-4xl" />,
      title: "Safety & Protection",
      description: "Ensure safe environments free from violence and discrimination for all women and girls.",
      targets: ["Safe spaces", "Legal protection", "Support services"]
    }
  ];

  const strategicApproaches = [
    {
      icon: <FaChartLine className="text-3xl" />,
      title: "Evidence-based Programs",
      description: "Use data and community feedback to design and scale interventions that deliver measurable results."
    },
    {
      icon: <FaHandsHelping className="text-3xl" />,
      title: "Partnership & Advocacy",
      description: "Collaborate with government, donors and civil society to influence policy and secure resources."
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Regional Reach",
      description: "Strengthen federation networks across all regions for inclusive representation and service delivery."
    },
    {
      icon: <FaBalanceScale className="text-3xl" />,
      title: "Sustainable Impact",
      description: "Build programs that create lasting change and can be scaled across Ethiopia."
    }
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Goals</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Strategic objectives driving women's empowerment across Ethiopia
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Strategic Goals</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    The Ethiopian Women Federation works to protect rights, strengthen leadership, 
                    and expand opportunities for women and girls across Ethiopia through evidence-based 
                    programs, policy advocacy, and community partnerships.
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    Our goals reflect the federation's commitment to systemic change: promoting gender 
                    equality, fostering economic independence, strengthening institutions, and creating 
                    safe communities for women and girls.
                  </p>
                  <div className="bg-purple-50 border-l-4 border-blue-500 p-6 rounded-lg">
                    <p className="text-purple-800 font-semibold italic">
                      "We measure our success not just by numbers, but by the transformed lives of 
                      Ethiopian women and the stronger communities they build."
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <img 
                    src={img} 
                    alt="Strategic Goals"
                    className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Strategic Approaches */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Our Approach</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {strategicApproaches.map((approach, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                      {approach.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{approach.title}</h3>
                    <p className="text-gray-600 text-sm">{approach.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals Grid */}
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Core Goals & Targets</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Six priority areas guide our programmatic work and advocacy efforts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {goals.map((goal, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mb-4">
                    {goal.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{goal.title}</h3>
                  <p className="text-gray-600 mb-4">{goal.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-700 text-sm">Key Targets:</h4>
                    <ul className="space-y-1">
                      {goal.targets.map((target, targetIndex) => (
                        <li key={targetIndex} className="text-gray-600 text-sm flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                          {target}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Measuring Our Impact</h2>
            <p className="text-xl text-gray-600 mb-8">
              We track outcomes across education, livelihoods, leadership and safety to ensure accountability
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">150,000+</div>
                <div className="text-gray-600">Women Reached</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">4,200+</div>
                <div className="text-gray-600">Trainings Delivered</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">2,500+</div>
                <div className="text-gray-600">Businesses Started</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">14</div>
                <div className="text-gray-600">Regions Covered</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Partner with us to empower women and girls through volunteering, funding, or program collaboration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              contact
            </Link>
            <Link
              to="/partners"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goal;