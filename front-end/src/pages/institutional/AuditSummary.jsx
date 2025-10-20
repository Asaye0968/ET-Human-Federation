// src/pages/transparency/AuditSummary.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFilePdf, FaBalanceScale, FaChartPie, FaUsers } from "react-icons/fa";
import img from '../../assets/r5.jpg'
const AuditSummary = () => {
  const audits = [
    {
      year: "2024",
      title: "Annual Audit Summary",
      highlights: [
        "All programs audited successfully",
        "100% compliance with financial regulations",
        "Enhanced internal financial control mechanisms",
      ],
      file: "#",
    },
    {
      year: "2023",
      title: "Financial & Program Audit",
      highlights: [
        "Verified financial statements for transparency",
        "Donor fund allocation reviewed",
        "Operational efficiency analysis completed",
      ],
      file: "#",
    },
    {
      year: "2022",
      title: "Audit & Compliance Report",
      highlights: [
        "Comprehensive review of all regional offices",
        "Policy adherence and reporting standards verified",
        "Recommendations for governance improvements",
      ],
      file: "#",
    },
  ];

  const expenditure = [
    { category: "Education Programs", amount: "3,200,000 ETB" },
    { category: "Health & Wellness", amount: "2,500,000 ETB" },
    { category: "Economic Empowerment", amount: "1,800,000 ETB" },
    { category: "Partnership & Collaboration", amount: "1,000,000 ETB" },
    { category: "Administration & Operations", amount: "900,000 ETB" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581090460271-3ed6dc24507a?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-black/50 py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Audit Summaries
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Ensuring accountability and financial integrity is at the core of
              the Ethiopian Women Federation. Explore our audit summaries and
              key findings.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Commitment to Accountability
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Our audit summaries provide a detailed examination of all
              financial and programmatic activities. By regularly reviewing our
              financial operations, we maintain transparency, improve
              operational efficiency, and strengthen trust among stakeholders.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-2">
                <FaBalanceScale className="text-blue-600" /> Financial compliance verified
              </li>
              <li className="flex items-center gap-2">
                <FaChartPie className="text-blue-600" /> Program expenditure tracked
              </li>
              <li className="flex items-center gap-2">
                <FaUsers className="text-blue-600" /> Regional and community audits included
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <img
              src={img}
              alt="Audit"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-bold mb-3">Audit Integrity</h3>
            <p className="text-gray-600">
              All audits are conducted independently and follow international
              accounting standards. The reports highlight financial performance,
              governance, and operational accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Audit Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Download Audits</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Access detailed audit reports and summaries from previous years.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {audits.map((audit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-blue-800">{audit.year}</h3>
                  <FaFilePdf className="text-red-600 text-2xl" />
                </div>
                <h4 className="font-semibold mb-2">{audit.title}</h4>
                <ul className="text-gray-600 text-sm mb-4 list-disc list-inside space-y-1">
                  {audit.highlights.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>
                <Link
                  to={audit.file}
                  className="text-blue-600 font-medium hover:underline"
                >
                  View / Download Audit
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expenditure Table */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Yearly Expenditure Overview
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-2xl shadow-lg overflow-hidden">
              <thead className="bg-blue-600 text-white text-left">
                <tr>
                  <th className="py-3 px-6">Category</th>
                  <th className="py-3 px-6">Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenditure.map((row, index) => (
                  <tr
                    key={index}
                    className={`border-b ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    }`}
                  >
                    <td className="py-3 px-6">{row.category}</td>
                    <td className="py-3 px-6 font-semibold">{row.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Strengthening Accountability
          </h2>
          <p className="text-lg mb-8">
            Our audit summaries provide stakeholders with clear, transparent, and actionable information to ensure trust and sustainability.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AuditSummary;
