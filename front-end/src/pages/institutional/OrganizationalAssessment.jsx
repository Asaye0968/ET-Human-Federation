// src/pages/transparency/OrganizationalAssessment.jsx
import React from "react";
import { Link } from "react-router-dom";
import { 
  FaUsers, 
  FaChartPie, 
  FaProjectDiagram, 
  FaLayerGroup,
  FaShieldAlt,
  FaRocket,
  FaAward,
  FaHandshake,
  FaChartLine,
  FaCog,
  FaEye,
  FaArrowRight
} from "react-icons/fa";
import orgImage1 from '../../assets/r1.jpg';
import orgImage2 from '../../assets/r2.jpg';
import orgImage3 from '../../assets/r3.jpg';
import orgImage4 from '../../assets/r4.jpg';
import heroBg from '../../assets/slide1.jpg'

const OrganizationalAssessment = () => {
  const departments = [
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Advocacy & Institutional Change",
      description: "Strengthening women's voices in policy-making, governance, and community engagement.",
      image: orgImage1,
      metrics: ["15+ Policy Reforms", "50+ Stakeholder Engagements", "12 Regional Advocacy Networks"],
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-r from-blue-500 to-cyan-500"
    },
    {
      icon: <FaChartPie className="text-3xl" />,
      title: "Resource Development",
      description: "Ensuring sustainable funding through donations, partnerships, and social enterprise.",
      image: orgImage2,
      metrics: ["200+ Partnerships", "95% Fund Utilization", "15M+ ETB Mobilized"],
      color: "from-green-500 to-emerald-500",
      gradient: "bg-gradient-to-r from-green-500 to-emerald-500"
    },
    {
      icon: <FaProjectDiagram className="text-3xl" />,
      title: "Programs & Services",
      description: "Implementing projects in education, health, economic empowerment, and community development.",
      image: orgImage3,
      metrics: ["150+ Programs", "80,000+ Beneficiaries", "12 Regions Covered"],
      color: "from-purple-500 to-pink-500",
      gradient: "bg-gradient-to-r from-purple-500 to-pink-500"
    },
    {
      icon: <FaLayerGroup className="text-3xl" />,
      title: "Administration & Governance",
      description: "Managing organizational operations, internal processes, and compliance with regulations.",
      image: orgImage4,
      metrics: ["100% Compliance", "50+ Staff Members", "6 Regional Offices"],
      color: "from-amber-500 to-orange-500",
      gradient: "bg-gradient-to-r from-amber-500 to-orange-500"
    },
  ];

  const keyFunctions = [
    {
      icon: <FaShieldAlt className="text-2xl" />,
      title: "Strategic Governance",
      description: "Oversight of strategic direction, policy compliance, and leadership excellence across all operations.",
      features: ["Board Oversight", "Policy Development", "Strategic Planning"],
      color: "blue"
    },
    {
      icon: <FaChartLine className="text-2xl" />,
      title: "Program Excellence",
      description: "Comprehensive monitoring and evaluation ensuring program alignment with organizational objectives.",
      features: ["Impact Assessment", "Quality Assurance", "Performance Metrics"],
      color: "green"
    },
    {
      icon: <FaCog className="text-2xl" />,
      title: "Operational Efficiency",
      description: "Optimizing processes, resource allocation, and regional coordination for maximum impact.",
      features: ["Process Optimization", "Resource Management", "Regional Coordination"],
      color: "purple"
    },
    {
      icon: <FaHandshake className="text-2xl" />,
      title: "Stakeholder Engagement",
      description: "Building strong partnerships and maintaining transparent communication with all stakeholders.",
      features: ["Partnership Development", "Community Outreach", "Transparent Reporting"],
      color: "amber"
    },
    {
      icon: <FaRocket className="text-2xl" />,
      title: "Innovation & Growth",
      description: "Driving organizational innovation and sustainable growth through strategic initiatives.",
      features: ["Digital Transformation", "Capacity Building", "Strategic Expansion"],
      color: "pink"
    },
    {
      icon: <FaAward className="text-2xl" />,
      title: "Quality Assurance",
      description: "Maintaining highest standards of service delivery and organizational excellence.",
      features: ["Quality Standards", "Best Practices", "Continuous Improvement"],
      color: "indigo"
    }
  ];

  const organizationalMetrics = [
    { value: "98%", label: "Program Success Rate", icon: "🎯" },
    { value: "12", label: "Regional Offices", icon: "🏢" },
    { value: "50+", label: "Dedicated Staff", icon: "👥" },
    { value: "5", label: "Years of Excellence", icon: "⭐" },
    { value: "200+", label: "Active Partnerships", icon: "🤝" },
    { value: "100%", label: "Financial Compliance", icon: "✓" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FaLayerGroup className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Organizational Assessment
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            Understanding the structure, functions, and performance of the Ethiopian Women Federation 
            - Building excellence in women's empowerment across Ethiopia.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {organizationalMetrics.slice(0, 3).map((metric, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-bold text-lg">{metric.value}</span>
                <span className="text-sm block">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Structure Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Organizational Structure
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The Ethiopian Women Federation is strategically structured to efficiently deliver programs 
              and support women across all regions of Ethiopia. Each department plays a critical role 
              in advancing our mission and achieving sustainable impact.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute top-4 left-4 w-16 h-16 ${dept.gradient} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                    {dept.icon}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {dept.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {dept.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {dept.metrics.map((metric, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className={`w-2 h-2 bg-gradient-to-r ${dept.color} rounded-full mr-3`}></div>
                        {metric}
                      </div>
                    ))}
                  </div>

                  <button className="group/btn inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300">
                    <span>Learn More</span>
                    <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Functions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Core Organizational Functions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our comprehensive organizational assessment ensures transparency, accountability, 
              and operational excellence across all functions and departments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFunctions.map((func, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200"
              >
                <div className={`w-16 h-16 ${
                  func.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  func.color === 'green' ? 'bg-green-100 text-green-600' :
                  func.color === 'purple' ? 'bg-purple-100 text-purple-600' :
                  func.color === 'amber' ? 'bg-amber-100 text-amber-600' :
                  func.color === 'pink' ? 'bg-pink-100 text-pink-600' :
                  'bg-indigo-100 text-indigo-600'
                } rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {func.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {func.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {func.description}
                </p>
                
                <div className="space-y-2">
                  {func.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-700">
                      <div className={`w-1.5 h-1.5 ${
                        func.color === 'blue' ? 'bg-blue-500' :
                        func.color === 'green' ? 'bg-green-500' :
                        func.color === 'purple' ? 'bg-purple-500' :
                        func.color === 'amber' ? 'bg-amber-500' :
                        func.color === 'pink' ? 'bg-pink-500' :
                        'bg-indigo-500'
                      } rounded-full mr-3`}></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Metrics */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Organizational Excellence Metrics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Key performance indicators demonstrating our commitment to organizational excellence 
              and sustainable impact across Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {organizationalMetrics.map((metric, index) => (
              <div 
                key={index} 
                className="text-center group p-6 rounded-2xl transition-all duration-500 hover:transform hover:scale-105 bg-white/80 backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-xl"
              >
                <div className="text-3xl mb-3">{metric.icon}</div>
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaEye className="text-3xl text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our Strategic Vision
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto">
            "Through continuous organizational assessment and strategic refinement, we are building 
            a federation that not only responds to today's challenges but anticipates tomorrow's 
            opportunities. Our commitment to excellence in governance, program delivery, and 
            stakeholder engagement ensures sustainable impact for women across Ethiopia."
          </p>
          <div className="text-gray-500 font-semibold">
            — Ethiopian Women Federation Leadership
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Strengthening Women's Empowerment Through Excellence
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Our organizational assessment guides strategic planning, enhances transparency, 
            and strengthens the Federation's impact across all regions of Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Connect With Our Leadership
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Learn About Our Mission
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OrganizationalAssessment;