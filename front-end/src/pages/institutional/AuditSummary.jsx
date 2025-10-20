// src/pages/transparency/AuditSummary.jsx
import React from "react";
import { Link } from "react-router-dom";
import { 
  FaFilePdf, 
  FaBalanceScale, 
  FaChartPie, 
  FaUsers, 
  FaEye,
  FaShieldAlt,
  FaChartLine,
  FaHandshake,
  FaArrowRight
} from "react-icons/fa";
import auditImage from '../../assets/r5.jpg';
import heroBg from '../../assets/slide11.jpg';

const AuditSummary = () => {
  const audits = [
    {
      year: "2024",
      title: "Annual Audit Summary Report",
      subtitle: "Comprehensive Financial Review & Compliance",
      description: "Complete audit of all federation programs and financial activities, demonstrating full compliance with national and international standards.",
      highlights: [
        "All programs audited successfully",
        "100% compliance with financial regulations",
        "Enhanced internal financial control mechanisms",
        "Zero significant findings"
      ],
      status: "Completed",
      scope: "National & Regional Operations",
      file: "#",
    },
    {
      year: "2023",
      title: "Financial & Program Audit Report",
      subtitle: "Stakeholder Confidence & Operational Excellence",
      description: "Detailed verification of financial statements and donor fund allocations, ensuring maximum operational efficiency and impact.",
      highlights: [
        "Verified financial statements for transparency",
        "Donor fund allocation reviewed",
        "Operational efficiency analysis completed",
        "Enhanced reporting systems implemented"
      ],
      status: "Completed",
      scope: "All Program Areas",
      file: "#",
    },
    {
      year: "2022",
      title: "Audit & Compliance Report",
      subtitle: "Governance Excellence & Policy Adherence",
      description: "Comprehensive review of regional offices and policy implementation, setting new standards for organizational governance.",
      highlights: [
        "Comprehensive review of all regional offices",
        "Policy adherence and reporting standards verified",
        "Recommendations for governance improvements",
        "Stakeholder satisfaction assessment"
      ],
      status: "Completed",
      scope: "National Coverage",
      file: "#",
    },
  ];

  const expenditure = [
    { category: "Education & Training Programs", amount: "3,200,000 ETB", percentage: "35%" },
    { category: "Health & Wellness Initiatives", amount: "2,500,000 ETB", percentage: "27%" },
    { category: "Economic Empowerment Projects", amount: "1,800,000 ETB", percentage: "20%" },
    { category: "Partnership & Collaboration", amount: "1,000,000 ETB", percentage: "11%" },
    { category: "Administration & Operations", amount: "900,000 ETB", percentage: "7%" },
  ];

  const keyMetrics = [
    { icon: FaShieldAlt, value: "100%", label: "Compliance Rate" },
    { icon: FaChartLine, value: "Zero", label: "Significant Findings" },
    { icon: FaUsers, value: "12", label: "Regions Covered" },
    { icon: FaHandshake, value: "50+", label: "Stakeholders Served" },
    { icon: FaBalanceScale, value: "100%", label: "Policy Adherence" },
    { icon: FaChartPie, value: "95%", label: "Funds to Programs" }
  ];

  return (
    <div className="min-h-screen bg-white">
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
              <FaShieldAlt className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Audit Summaries
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            Ensuring accountability and financial integrity is at the core of the Ethiopian Women Federation. 
            Explore our comprehensive audit summaries and key findings.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {keyMetrics.slice(0, 3).map((metric, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="font-bold text-lg">{metric.value}</span>
                <span className="text-sm block">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Our Commitment to Financial Integrity
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                The Ethiopian Women Federation maintains the highest standards of financial accountability 
                and transparency. Our comprehensive audit processes ensure that every resource is utilized 
                effectively to empower women and transform communities across Ethiopia.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FaBalanceScale className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Financial Compliance Verified</h4>
                    <p className="text-gray-600">Rigorous adherence to national and international financial standards</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <FaChartPie className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Program Expenditure Tracked</h4>
                    <p className="text-gray-600">Comprehensive monitoring of all program-related financial activities</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FaUsers className="text-purple-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Regional & Community Audits</h4>
                    <p className="text-gray-600">Inclusive audit processes covering all regional operations</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <img
                src={auditImage}
                alt="Audit Process"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Audit Integrity & Excellence</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  All audits are conducted independently following international accounting standards. 
                  Our reports provide transparent insights into financial performance, governance excellence, 
                  and operational accountability.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-700">100%</div>
                    <div className="text-sm text-blue-600">Independent Audits</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-700">Zero</div>
                    <div className="text-sm text-green-600">Major Findings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Reports Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Audit Reports
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access our detailed audit reports and summaries demonstrating our commitment 
              to financial transparency and accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {audits.map((audit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50 border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-bold text-blue-800 bg-blue-100 px-4 py-2 rounded-lg">
                      {audit.year}
                    </span>
                    <FaFilePdf className="text-red-500 text-3xl" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {audit.title}
                  </h3>
                  <p className="text-blue-600 font-medium mb-4">{audit.subtitle}</p>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {audit.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {audit.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                      {audit.status}
                    </span>
                    <span>{audit.scope}</span>
                  </div>

                  <Link
                    to={audit.file}
                    className="group/view inline-flex items-center justify-between w-full bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300"
                  >
                    <span>View Full Report</span>
                    <FaEye className="group-hover/view:scale-110 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expenditure Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Financial Allocation Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Transparent breakdown of our yearly expenditure across key program areas
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                  <tr>
                    <th className="py-4 px-6 text-left font-semibold">Program Category</th>
                    <th className="py-4 px-6 text-right font-semibold">Amount</th>
                    <th className="py-4 px-6 text-right font-semibold">Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {expenditure.map((row, index) => (
                    <tr
                      key={index}
                      className={`border-b border-gray-200 hover:bg-blue-50 transition-colors ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="py-4 px-6 font-medium text-gray-900">{row.category}</td>
                      <td className="py-4 px-6 text-right font-bold text-blue-700">{row.amount}</td>
                      <td className="py-4 px-6 text-right font-semibold text-gray-600">{row.percentage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="bg-blue-50 p-6 border-t border-blue-200">
              <div className="flex justify-between items-center">
                <div className="text-blue-800 font-semibold">
                  Total Commitment to Women's Empowerment
                </div>
                <div className="text-2xl font-bold text-blue-700">
                  9,400,000 ETB
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Audit Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Key metrics demonstrating our unwavering commitment to financial integrity and transparency
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {keyMetrics.map((metric, index) => (
              <div 
                key={index} 
                className="text-center group p-6 rounded-2xl transition-all duration-500 hover:transform hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.08) 100%)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(59, 130, 246, 0.1)'
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300 shadow-lg">
                  <metric.icon className="text-2xl text-white" />
                </div>
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-gray-600 group-hover:text-blue-700 transition-colors duration-300">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Strengthening Trust Through Financial Accountability
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Our comprehensive audit processes provide stakeholders with clear, transparent, 
            and actionable information to ensure trust, sustainability, and continued impact 
            across all our initiatives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Contact Our Finance Team
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/annual-report"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300"
            >
          See Our Annual Report            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AuditSummary;