// src/pages/transparency/OrganizationalAssessment.jsx
import { Import } from "lucide-react";
import React from "react";
import { FaUsers, FaChartPie, FaProjectDiagram, FaLayerGroup } from "react-icons/fa";
import { Link } from "react-router-dom";

const OrganizationalAssessment = () => {
  const departments = [
    {
      icon: <FaUsers className="text-4xl text-blue-600" />,
      title: "Advocacy & Institutional Change",
      description:
        "Strengthening women’s voices in policy-making, governance, and community engagement."
    },
    {
      icon: <FaChartPie className="text-4xl text-blue-600" />,
      title: "Resource Development",
      description:
        "Ensuring sustainable funding through donations, partnerships, and social enterprise."
    },
    {
      icon: <FaProjectDiagram className="text-4xl text-blue-600" />,
      title: "Programs & Services",
      description:
        "Implementing projects in education, health, economic empowerment, peace building, and community development."
    },
    {
      icon: <FaLayerGroup className="text-4xl text-blue-600" />,
      title: "Administration & Governance",
      description:
        "Managing organizational operations, internal processes, and compliance with regulations."
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581092160615-6a124d10f8c1?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-black/50 py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Organizational Assessment
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Understanding the structure, functions, and performance of the Ethiopian Women Federation.
            </p>
          </div>
        </div>
      </section>

      {/* Department Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Organizational Structure
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The Ethiopian Women Federation is structured to efficiently deliver programs and support women across all regions of Ethiopia. Each department plays a critical role in advancing our mission and achieving impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="mb-4 justify-items-center">{dept.icon}</div>
                <h3 className="text-xl font-bold mb-2">{dept.title}</h3>
                <p className="text-gray-600 text-sm">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Functional Highlights */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Key Functions</h2>
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
            Our organizational assessment ensures transparency, accountability, and efficiency in all operations. We continuously evaluate performance to improve program delivery and governance.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all">
              <h3 className="font-bold text-lg mb-3">Governance</h3>
              <p className="text-gray-600 text-sm">
                Oversight of strategic direction, policy compliance, and leadership roles.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all">
              <h3 className="font-bold text-lg mb-3">Program Evaluation</h3>
              <p className="text-gray-600 text-sm">
                Monitoring and assessing all programs to ensure alignment with objectives.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all">
              <h3 className="font-bold text-lg mb-3">Operational Efficiency</h3>
              <p className="text-gray-600 text-sm">
                Optimizing processes, resource allocation, and regional coordination for maximum impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Strengthening Women Empowerment
          </h2>
          <p className="text-lg mb-8">
            Our organizational assessment guides strategic planning, enhances transparency, and strengthens the Federation's impact across Ethiopia.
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

export default OrganizationalAssessment;
