// src/pages/transparency/AnnualReport.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFilePdf, FaChartLine, FaGlobeAfrica, FaUsers, FaBalanceScale } from "react-icons/fa";
import img from '../../assets/r1.jpg'
const AnnualReport = () => {
  const reports = [
    {
      year: "2024",
      title: "Women’s Empowerment and Impact Report",
      description:
        "A comprehensive overview of our national programs, advocacy outcomes, and capacity development activities for 2024.",
      file: "#",
    },
    {
      year: "2023",
      title: "Building Resilience and Economic Inclusion",
      description:
        "Showcasing our efforts in strengthening local associations and women-led enterprises across Ethiopia.",
      file: "#",
    },
    {
      year: "2022",
      title: "Promoting Gender Equality and Institutional Change",
      description:
        "Annual summary of achievements in policy advocacy, community development, and leadership initiatives.",
      file: "#",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554224154-22dec7ec8818?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-black/50 py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Annual Reports
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Transparency and accountability are the pillars of our Federation’s
              work. Explore our yearly achievements, financial statements, and
              program outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Transparency Through Reporting
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Each year, the Ethiopian Women Federation publishes an Annual Report that
              details our initiatives, partnerships, and measurable impact. These
              reports ensure transparency, encourage collaboration, and highlight
              progress toward gender equality and community development goals.
            </p>

            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center">
                <FaChartLine className="text-blue-600 mr-2" /> Financial and Program Performance
              </li>
              <li className="flex items-center">
                <FaUsers className="text-blue-600 mr-2" /> Impact on Women and Communities
              </li>
              <li className="flex items-center">
                <FaBalanceScale className="text-blue-600 mr-2" /> Governance and Policy Accountability
              </li>
              <li className="flex items-center">
                <FaGlobeAfrica className="text-blue-600 mr-2" /> Regional Program Coverage and Reach
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <img
              src={img}
              alt="Annual Report"
              className="w-full h-64 object-cover rounded-lg mb-6"
            />
            <h3 className="text-2xl font-bold mb-3">Financial Transparency</h3>
            <p className="text-gray-600">
              Our Federation maintains strict financial accountability and regularly
              audited reports, ensuring that donor and partner contributions are
              used effectively to empower women and communities.
            </p>
          </div>
        </div>
      </section>

      {/* Annual Report Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Explore Our Reports</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Download or view previous reports to learn more about our ongoing
              initiatives and milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reports.map((report, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-blue-800">
                    {report.year}
                  </h3>
                  <FaFilePdf className="text-red-600 text-2xl" />
                </div>
                <h4 className="font-semibold mb-2">{report.title}</h4>
                <p className="text-gray-600 text-sm mb-4">
                  {report.description}
                </p>
                <Link
                  to={report.file}
                  className="text-blue-600 font-medium hover:underline"
                >
                  View / Download Report
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Strengthening Trust Through Transparency
          </h2>
          <p className="text-lg mb-8">
            Our commitment to openness ensures accountability and fosters lasting
            partnerships with communities, donors, and government institutions.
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

export default AnnualReport;
