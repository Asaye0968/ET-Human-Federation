// src/pages/transparency/StrategicPlan.jsx
import React from "react";
import { FaCalendarAlt, FaChartLine, FaArrowRight } from "react-icons/fa";
import strategicImage1 from '../../assets/r1.jpg';
import strategicImage2 from '../../assets/r2.jpg';
import strategicImage3 from '../../assets/r3.jpg';
import strategicImage4 from '../../assets/r4.jpg';
import strategicImage5 from '../../assets/r5.jpg';
import heroBg from '../../assets/slide1.jpg'
const StrategicPlan = () => {
  const strategicPillars = [
    {
      title: "Institutional Transformation and System Strengthening",
      description: "Expanding and reinforcing organizational systems and structures to ensure effective governance, accountability, and sustainable impact.",
      objectives: [
        "Modernize organizational infrastructure and digital systems",
        "Enhance governance frameworks and compliance mechanisms",
        "Strengthen accountability and transparency systems",
        "Develop sustainable operational and financial models"
      ],
      image: strategicImage1,
      color: "from-blue-500 to-cyan-500",
      stats: ["50% efficiency gain", "100% compliance", "Digital transformation"]
    },
    {
      title: "Wealth Creation and Economic Empowerment",
      description: "Promoting women's participation in wealth creation through entrepreneurship, access to resources, and market-relevant skills development.",
      objectives: [
        "Expand entrepreneurship and business development programs",
        "Increase access to financial resources and capital",
        "Develop market-relevant technical and soft skills",
        "Support women-led businesses and cooperatives"
      ],
      image: strategicImage2,
      color: "from-green-500 to-emerald-500",
      stats: ["10,000+ entrepreneurs", "45% income growth", "200+ businesses"]
    },
    {
      title: "Partnership and Collaboration Enhancement",
      description: "Building and strengthening strategic networks, alliances, and cooperative platforms with diverse stakeholders to advance women's rights.",
      objectives: [
        "Forge strategic multi-sector partnerships",
        "Expand international and local collaborative networks",
        "Enhance stakeholder engagement and communication",
        "Build sustainable multi-sectoral alliances"
      ],
      image: strategicImage3,
      color: "from-purple-500 to-pink-500",
      stats: ["25+ partnerships", "15 sectors", "Global reach"]
    },
    {
      title: "Capacity Building for Women's Dual Empowerment",
      description: "Advancing women's social and economic empowerment through comprehensive training, leadership development, and improved access to opportunities.",
      objectives: [
        "Leadership development and mentorship programs",
        "Technical and vocational skills training initiatives",
        "Access to educational and professional resources",
        "Career development and advancement opportunities"
      ],
      image: strategicImage4,
      color: "from-amber-500 to-orange-500",
      stats: ["50,000+ trained", "350 leaders", "92% success rate"]
    },
    {
      title: "Peacebuilding and Community Development",
      description: "Contributing to the creation of peaceful, inclusive, and resilient communities that foster sustainable development and gender equality.",
      objectives: [
        "Community peace and reconciliation initiatives",
        "Social cohesion and integration programs",
        "Gender equality advocacy and awareness",
        "Sustainable community development projects"
      ],
      image: strategicImage5,
      color: "from-indigo-500 to-blue-500",
      stats: ["500+ communities", "Peace networks", "Inclusive development"]
    }
  ];

  const timeline = [
    { 
      year: "2025", 
      activity: "Launch and implementation of strategic initiatives across all regions",
      focus: "Foundation Building"
    },
    { 
      year: "2026", 
      activity: "Expansion and scaling of successful programs and partnerships",
      focus: "Growth & Expansion"
    },
    { 
      year: "2027", 
      activity: "Mid-term evaluation, impact assessment, and strategic adjustments",
      focus: "Evaluation & Optimization"
    },
    { 
      year: "2028", 
      activity: "Consolidation of gains and deepening of community impact",
      focus: "Consolidation"
    },
    { 
      year: "2029", 
      activity: "Final evaluation, impact reporting, and next strategic planning cycle",
      focus: "Transition & Planning"
    }
  ];

  const expectedOutcomes = [
    { metric: "Organizational Capacity", target: "50% increase in operational efficiency", current: "Baseline", progress: "0" },
    { metric: "Women Entrepreneurs", target: "10,000+ women supported", current: "2,500", progress: "25" },
    { metric: "Strategic Partnerships", target: "25+ new collaborations", current: "8", progress: "32" },
    { metric: "Training Programs", target: "50,000+ women trained", current: "15,000", progress: "30" },
    { metric: "Community Reach", target: "500+ communities engaged", current: "150", progress: "30" },
    { metric: "Policy Influence", target: "15+ policy reforms", current: "5", progress: "33" }
  ];

  const keyMetrics = [
    { value: "5 Years", label: "Strategic Horizon", description: "Comprehensive planning period" },
    { value: "5 Pillars", label: "Strategic Focus", description: "Core areas of intervention" },
    { value: "12 Regions", label: "Geographic Coverage", description: "Nationwide implementation" },
    { value: "100K+", label: "Target Beneficiaries", description: "Women across Ethiopia" }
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
              <FaCalendarAlt className="text-3xl" />
            </div>
          </div>
          
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
            <FaCalendarAlt className="text-xl" />
            <span className="text-xl font-semibold">2025-2029 Strategic Framework</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Strategic Plan 2025-2029
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            A comprehensive roadmap driving transformation, promoting gender equality, and ensuring active participation of women in national development.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {keyMetrics.map((metric, index) => (
              <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-3">
                <div className="font-bold text-lg">{metric.value}</div>
                <div className="text-sm">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Ethiopian Women's Federation Strategic Framework
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 leading-relaxed">
              <p className="text-xl text-gray-600">
                To realize the founding vision and mission of the Ethiopian Women's Federation, the organization has identified five institutional strategic goals. The 2025–2029 Strategic Plan was developed to guide the Federation's efforts in achieving these objectives effectively.
              </p>
              <p className="text-xl text-gray-600">
                The plan is built upon five strategic pillars that serve as the foundation for fulfilling the Federation's purpose. This strategic framework serves as a roadmap for the Ethiopian Women's Federation to drive transformation, promote gender equality, and ensure the active participation of women in all aspects of national development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Pillars */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Five Strategic Pillars
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Foundation for achieving our institutional goals and fulfilling our purpose through comprehensive strategic implementation
            </p>
          </div>

          <div className="space-y-12">
            {strategicPillars.map((pillar, index) => (
              <div key={index} className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-2/5 relative overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className={`absolute top-4 left-4 bg-gradient-to-r ${pillar.color} text-white px-4 py-2 rounded-full font-bold text-lg`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  <div className="lg:w-3/5 p-8">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                      {pillar.title}
                    </h3>
                    
                    <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                      {pillar.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-4 text-lg">Key Objectives:</h4>
                      <ul className="space-y-3">
                        {pillar.objectives.map((objective, objIndex) => (
                          <li key={objIndex} className="flex items-start gap-3 text-gray-700">
                            <div className={`w-2 h-2 bg-gradient-to-r ${pillar.color} rounded-full mt-2 flex-shrink-0`}></div>
                            <span>{objective}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {pillar.stats.map((stat, statIndex) => (
                        <span key={statIndex} className={`bg-gradient-to-r ${pillar.color} bg-opacity-10 text-gray-700 px-3 py-1 rounded-full text-sm font-medium`}>
                          {stat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

         <div className="relative w-[85%] mx-auto ">
  {/* Modern Timeline Line with Gradient */}
  <div className="absolute  left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-400 via-purple-500 to-pink-400 shadow-lg"></div>
  
  {/* Glow Effect */}
  <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-200 via-purple-300 to-pink-200 blur-sm opacity-60"></div>
  
  <div className="space-y-12">
    {timeline.map((item, index) => (
      <div key={index} className="relative flex items-start group">
        {/* Animated Timeline Dot */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-white border-4 border-purple-500 rounded-full z-20 group-hover:scale-125 group-hover:bg-purple-500 transition-all duration-300 shadow-lg"></div>
        
        {/* Glow Effect for Dot */}
        <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-purple-400 rounded-full z-10 group-hover:scale-150 group-hover:opacity-50 transition-all duration-300 blur-sm"></div>
        
        {/* Year Badge - Mobile & Desktop */}
        <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 -top-8 md:-top-10 z-30">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg group-hover:scale-110 transition-transform duration-300">
            {item.year}
          </div>
        </div>

        {/* Content Card */}
        <div className={`ml-16 md:ml-0 w-full md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
          <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:transform group-hover:-translate-y-2 border border-gray-100 relative overflow-hidden">
            
            {/* Gradient Border Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl"></div>
            
            {/* Focus Badge */}
            <div className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-green-200">
              {item.focus}
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <h3 className="text-xl font-bold text-gray-900 mb-4 leading-relaxed">
                {item.activity}
              </h3>
              
              {/* Progress Indicator */}
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Year {index + 1} of 5</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>{((index + 1) / 5 * 100).toFixed(0)}% Complete</span>
                </div>
              </div>
            </div>

            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 opacity-5 rounded-tr-2xl rounded-bl-2xl"></div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
      {/* Expected Outcomes */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Expected Outcomes & Progress Tracking
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Measurable targets and progress indicators for the 2025-2029 strategic period
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expectedOutcomes.map((outcome, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{outcome.metric}</h3>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FaChartLine className="text-blue-600" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Current Progress</span>
                    <span className="font-semibold text-blue-600">{outcome.current}</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${outcome.progress}%` }}
                    ></div>
                  </div>
                  
                  <div className="text-center">
                    <span className="text-2xl font-bold text-gray-900">{outcome.progress}%</span>
                    <p className="text-sm text-gray-600 mt-1">{outcome.target}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

  

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Our Strategic Journey
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Partner with us to implement this strategic plan and create lasting impact for women across Ethiopia. 
            Together, we can build a more equitable and prosperous future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Connect With Our Team
              <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Learn About Our Mission
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StrategicPlan;