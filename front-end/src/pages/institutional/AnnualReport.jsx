// src/pages/transparency/AnnualReport.jsx
import React from "react";
import { Link } from "react-router-dom";
import { 
  FaFilePdf, 
  FaChartLine, 
  FaGlobeAfrica, 
  FaUsers, 
  FaBalanceScale,
  FaEye,
  FaArrowRight,
  FaAward,
  FaHandshake,
  FaChartBar
} from "react-icons/fa";
import reportCover from '../../assets/r1.jpg'; 
import heroBg from '../../assets/slide1.jpg'; 

const AnnualReport = () => {
  const reports = [
    {
      year: "2024",
      title: "Women's Empowerment and Impact Report",
      subtitle: "Transforming Communities Through Collective Action",
      description: "A comprehensive overview of our national programs, advocacy outcomes, and capacity development activities for 2024. This report highlights significant milestones in women's economic empowerment and leadership development across Ethiopia.",
      highlights: ["15,000+ women trained", "85% program success rate", "12 regional partnerships"],
      file: "#",
      pages: "84",
      language: "English | Amharic"
    },
    {
      year: "2023",
      title: "Building Resilience and Economic Inclusion",
      subtitle: "Strengthening Women-Led Enterprises",
      description: "Showcasing our efforts in strengthening local associations and women-led enterprises across Ethiopia. The report details our economic inclusion initiatives and their measurable impact on community development.",
      highlights: ["200+ enterprises supported", "45% income growth", "8 new economic zones"],
      file: "#",
      pages: "76",
      language: "English | Amharic"
    },
    {
      year: "2022",
      title: "Promoting Gender Equality and Institutional Change",
      subtitle: "Advocacy and Policy Reform Achievements",
      description: "Annual summary of achievements in policy advocacy, community development, and leadership initiatives. This report marks significant progress in gender mainstreaming across institutional frameworks.",
      highlights: ["5 policy reforms", "30,000+ beneficiaries", "92% stakeholder satisfaction"],
      file: "#",
      pages: "68",
      language: "English | Amharic"
    },
  ];

  const keyMetrics = [
    { icon: FaUsers, value: "50,000+", label: "Women Empowered" },
    { icon: FaChartBar, value: "85%", label: "Program Success Rate" },
    { icon: FaGlobeAfrica, value: "12", label: "Regions Covered" },
    { icon: FaHandshake, value: "200+", label: "Strategic Partnerships" },
    { icon: FaAward, value: "15", label: "National Awards" },
    { icon: FaChartLine, value: "45%", label: "Income Growth" }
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
              <FaFilePdf className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Annual Reports
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            Transparency and accountability are the cornerstones of our Federation's commitment 
            to women's empowerment and community development.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {keyMetrics.slice(0, 4).map((metric, index) => (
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
                Our Commitment to Transparency
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Each year, the Ethiopian Women Federation publishes comprehensive Annual Reports 
                that detail our initiatives, partnerships, and measurable impact. These documents 
                serve as a testament to our dedication to accountability, encouraging collaboration, 
                and showcasing progress toward gender equality and sustainable community development.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FaChartLine className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Financial & Program Performance</h4>
                    <p className="text-gray-600">Detailed analysis of resource allocation and program outcomes</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <FaUsers className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Impact Measurement</h4>
                    <p className="text-gray-600">Comprehensive assessment of our work on women and communities</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FaBalanceScale className="text-purple-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Governance & Accountability</h4>
                    <p className="text-gray-600">Transparent reporting on organizational governance and policies</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FaGlobeAfrica className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Regional Reach</h4>
                    <p className="text-gray-600">Documentation of program coverage and geographical impact</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <img
                src={reportCover}
                alt="Annual Report Cover"
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Financial Transparency</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our Federation maintains rigorous financial accountability with regularly 
                  audited reports, ensuring that all contributions are utilized effectively 
                  to empower women and transform communities across Ethiopia.
                </p>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-700">100%</div>
                    <div className="text-sm text-blue-600">Audited Reports</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-700">95%</div>
                    <div className="text-sm text-green-600">Funds to Programs</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Annual Report Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Our Reports
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access our comprehensive annual reports to gain insights into our initiatives, 
              achievements, and the measurable impact of our work across Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {reports.map((report, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-blue-50 border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-bold text-blue-800 bg-blue-100 px-4 py-2 rounded-lg">
                      {report.year}
                    </span>
                    <FaFilePdf className="text-red-500 text-3xl" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                    {report.title}
                  </h3>
                  <p className="text-blue-600 font-medium mb-4">{report.subtitle}</p>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {report.description}
                  </p>

                  <div className="space-y-3 mb-6">
                    {report.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {highlight}
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm text-gray-500 mb-6">
                    <span>{report.pages} Pages</span>
                    <span>{report.language}</span>
                  </div>

                  <Link
                    to={report.file}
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

     {/* Key Metrics Section */}
<section className="py-20 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
  <div className="max-w-7xl mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
        Our Impact in Numbers
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Measurable results that demonstrate our commitment to women's empowerment 
        and community development across Ethiopia.
      </p>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
      {keyMetrics.map((metric, index) => (
        <div 
          key={index} 
          className="text-center group p-6 rounded-2xl transition-all duration-500 hover:transform hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.05) 0%, rgba(139, 92, 246, 0.08) 100%)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(168, 85, 247, 0.1)'
          }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:from-purple-600 group-hover:to-indigo-600 transition-all duration-300 shadow-lg">
            <metric.icon className="text-2xl text-white" />
          </div>
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            {metric.value}
          </div>
          <div className="text-sm font-medium text-gray-600 group-hover:text-purple-700 transition-colors duration-300">
            {metric.label}
          </div>
        </div>
      ))}
    </div>

    {/* Decorative Elements */}
    <div className="mt-16 text-center">
      <div className="inline-flex items-center gap-2 text-purple-600 font-semibold">
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
        Continuously Making a Difference
        <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  </div>
</section>
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-500 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Strengthening Trust Through Transparency
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Our unwavering commitment to openness and accountability fosters lasting partnerships 
            with communities, donors, and government institutions, ensuring sustainable impact 
            across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-700 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
            >
              Contact Our Team
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300"
            >
              Learn About Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AnnualReport;