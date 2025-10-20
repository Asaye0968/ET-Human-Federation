// src/pages/transparency/StrategicPlan.jsx
import React from "react";
import { 
  FaBuilding, 
  FaHandHoldingUsd, 
  FaHandshake, 
  FaUserGraduate, 
  FaPeace,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaChartLine
} from "react-icons/fa";

const StructuralPlan = () => {
  const strategicPillars = [
    {
      icon: <FaBuilding className="text-4xl" />,
      title: "Institutional Transformation and System Strengthening",
      description: "Expanding and reinforcing organizational systems and structures to ensure effective governance, accountability, and sustainable impact.",
      objectives: [
        "Modernize organizational infrastructure",
        "Enhance governance frameworks",
        "Strengthen accountability mechanisms",
        "Develop sustainable operational models"
      ]
    },
    {
      icon: <FaHandHoldingUsd className="text-4xl" />,
      title: "Wealth Creation and Economic Empowerment",
      description: "Promoting women's participation in wealth creation through entrepreneurship, access to resources, and skills development initiatives.",
      objectives: [
        "Expand entrepreneurship programs",
        "Increase access to financial resources",
        "Develop market-relevant skills",
        "Support women-led businesses"
      ]
    },
    {
      icon: <FaHandshake className="text-4xl" />,
      title: "Partnership and Collaboration Enhancement",
      description: "Building and strengthening networks, alliances, and cooperative platforms with stakeholders to advance women's rights and development.",
      objectives: [
        "Forge strategic partnerships",
        "Expand collaborative networks",
        "Enhance stakeholder engagement",
        "Build multi-sectoral alliances"
      ]
    },
    {
      icon: <FaUserGraduate className="text-4xl" />,
      title: "Capacity Building for Women's Dual Empowerment",
      description: "Advancing women's social and economic empowerment through training, leadership development, and improved access to opportunities and resources.",
      objectives: [
        "Leadership development programs",
        "Skills training initiatives",
        "Access to educational resources",
        "Professional development opportunities"
      ]
    },
    {
      icon: <FaPeace className="text-4xl" />,
      title: "Peacebuilding and Community Development",
      description: "Contributing to the creation of peaceful, inclusive, and resilient communities that foster sustainable development and gender equality.",
      objectives: [
        "Community peace initiatives",
        "Social cohesion programs",
        "Gender equality advocacy",
        "Sustainable development projects"
      ]
    }
  ];

  const timeline = [
    { year: "2025", activity: "Launch and implementation of strategic initiatives" },
    { year: "2026", activity: "Expansion and scaling of successful programs" },
    { year: "2027", activity: "Mid-term evaluation and strategic adjustments" },
    { year: "2028", activity: "Consolidation and impact assessment" },
    { year: "2029", activity: "Final evaluation and next strategic planning" }
  ];

  const expectedOutcomes = [
    { metric: "Organizational Capacity", target: "50% increase in operational efficiency" },
    { metric: "Women Entrepreneurs", target: "10,000+ women supported" },
    { metric: "Strategic Partnerships", target: "25+ new collaborations" },
    { metric: "Training Programs", target: "50,000+ women trained" },
    { metric: "Community Reach", target: "500+ communities engaged" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2070&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-purple-800/70 py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <FaCalendarAlt className="text-3xl" />
              <span className="text-xl font-semibold">2025-2029</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Strategic Plan 2025-2029
            </h1>
            <p className="text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
              A comprehensive roadmap driving transformation, promoting gender equality, and ensuring active participation of women in national development.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
              Ethiopian Women's Federation Strategic Framework
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                To realize the founding vision and mission of the Ethiopian Women's Federation, the organization has identified five institutional strategic goals. The 2025–2029 Strategic Plan was developed to guide the Federation's efforts in achieving these objectives effectively.
              </p>
              <p>
                The plan is built upon five strategic pillars that serve as the foundation for fulfilling the Federation's purpose. This strategic framework serves as a roadmap for the Ethiopian Women's Federation to drive transformation, promote gender equality, and ensure the active participation of women in all aspects of national development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Five Strategic Pillars
            </h2>
            <p className="text-xl text-gray-600">
              Foundation for achieving our institutional goals and fulfilling our purpose
            </p>
          </div>

          <div className="space-y-8">
            {strategicPillars.map((pillar, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                      {pillar.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">{pillar.title}</h3>
                    </div>
                    
                    <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Key Objectives:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {pillar.objectives.map((objective, objIndex) => (
                          <li key={objIndex} className="flex items-center gap-2 text-gray-600">
                            <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                            {objective}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Implementation Timeline
            </h2>
            <p className="text-xl text-gray-600">
              Five-year roadmap for strategic execution and impact assessment
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-purple-200"></div>
            
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-center">
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-purple-600 rounded-full z-10"></div>
                  
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-l-4 border-purple-500">
                      <div className="flex items-center gap-3 mb-3">
                        <FaCalendarAlt className="text-purple-600" />
                        <span className="text-xl font-bold text-purple-600">{item.year}</span>
                      </div>
                      <p className="text-gray-700">{item.activity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Expected Outcomes
            </h2>
            <p className="text-xl text-gray-600">
              Measurable targets for the 2025-2029 strategic period
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expectedOutcomes.map((outcome, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <FaChartLine className="text-3xl text-purple-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-800 mb-2">{outcome.metric}</h3>
                <p className="text-purple-600 font-semibold">{outcome.target}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-500 to-purple-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Our Strategic Journey
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Partner with us to implement this strategic plan and create lasting impact for women across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition transform hover:scale-105"
            >
Contact  US          </a>
            {/* <a
              href="/download-strategic-plan"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition transform hover:scale-105"
            >
              Download Full Plan
            </a> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StructuralPlan;