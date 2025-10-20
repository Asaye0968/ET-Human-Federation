// src/pages/transparency/Performance.jsx
import React from "react";
import { 
  FaChartLine, 
  FaAward, 
  FaUsers, 
  FaHandsHelping, 
  FaStar,
  FaRocket,
  FaHeart,
  FaShieldAlt,
  FaRegSmile,
  FaMapMarkerAlt,
  FaSeedling
} from "react-icons/fa";
import performanceImg1 from '../../assets/r1.jpg';
import performanceImg2 from '../../assets/r2.jpg';
import performanceImg3 from '../../assets/r3.jpg';
import performanceImg4 from '../../assets/r4.jpg';

const Performance = () => {
  const metrics = [
    { 
      icon: <FaUsers className="text-4xl" />, 
      label: "Women Empowered", 
      value: "25,000+",
      description: "Active members engaged in our programs",
      color: "from-blue-500 to-cyan-500"
    },
    { 
      icon: <FaChartLine className="text-4xl" />, 
      label: "Successful Programs", 
      value: "150+",
      description: "Initiatives implemented nationwide",
      color: "from-green-500 to-emerald-500"
    },
    { 
      icon: <FaHandsHelping className="text-4xl" />, 
      label: "Community Impact", 
      value: "80,000+",
      description: "Lives transformed across Ethiopia",
      color: "from-purple-500 to-pink-500"
    },
    { 
      icon: <FaAward className="text-4xl" />, 
      label: "National Recognitions", 
      value: "12+",
      description: "Awards for excellence and impact",
      color: "from-amber-500 to-orange-500"
    },
  ];

  const impactStories = [
    {
      image: performanceImg1,
      title: "Digital Literacy Revolution",
      description: "Training 5,000 women in digital skills across rural communities, bridging the technology gap and creating new economic opportunities.",
      icon: <FaRocket className="text-2xl" />,
      stats: "5,000 women trained • 85% employment rate",
      color: "blue"
    },
    {
      image: performanceImg2,
      title: "Agricultural Empowerment",
      description: "Supporting women farmers with modern techniques and market access, increasing yields by 60% and household incomes by 45%.",
      icon: <FaSeedling className="text-2xl" />,
      stats: "3,200 farmers supported • 60% yield increase",
      color: "green"
    },
    {
      image: performanceImg3,
      title: "Healthcare Access Initiative",
      description: "Providing healthcare services and education to 15,000 women and children in underserved regions, improving health outcomes significantly.",
      icon: <FaHeart className="text-2xl" />,
      stats: "15,000 beneficiaries • 12 health centers",
      color: "pink"
    },
    {
      image: performanceImg4,
      title: "Leadership Development",
      description: "Cultivating the next generation of women leaders through mentorship and training programs, with 350 graduates assuming leadership roles.",
      icon: <FaStar className="text-2xl" />,
      stats: "350 leaders trained • 92% success rate",
      color: "purple"
    }
  ];

  const regionalImpact = [
    { region: "Addis Ababa", programs: 45, beneficiaries: "15,000+", growth: "32%" },
    { region: "Oromia", programs: 38, beneficiaries: "22,000+", growth: "45%" },
    { region: "Amhara", programs: 32, beneficiaries: "18,500+", growth: "28%" },
    { region: "SNNPR", programs: 28, beneficiaries: "12,000+", growth: "38%" },
    { region: "Tigray", programs: 25, beneficiaries: "8,500+", growth: "22%" },
    { region: "Other Regions", programs: 42, beneficiaries: "14,000+", growth: "35%" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white py-24"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FaChartLine className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Organizational Performance
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed mb-8">
            Tracking our impact and achievements to ensure transparency, accountability, 
            and effectiveness across all regions of Ethiopia.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="font-bold text-lg">98%</span>
              <span className="text-sm block">Program Success</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="font-bold text-lg">12</span>
              <span className="text-sm block">Regions Covered</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="font-bold text-lg">5 Years</span>
              <span className="text-sm block">Of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Quantifying our commitment to women's empowerment and community development across Ethiopia
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${metric.color} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:scale-110 transition-transform duration-300`}>
                  {metric.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">
                  {metric.value}
                </h3>
                <p className="text-lg font-semibold text-gray-800 mb-2 text-center">
                  {metric.label}
                </p>
                <p className="text-gray-600 text-sm text-center">
                  {metric.description}
                </p>
                
                {/* Animated background element */}
                <div className={`absolute inset-0 bg-gradient-to-r ${metric.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-300 -z-10`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Success Stories & Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Real stories of transformation and empowerment from across Ethiopia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {impactStories.map((story, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-r ${
                    story.color === 'blue' ? 'from-blue-500 to-cyan-500' :
                    story.color === 'green' ? 'from-green-500 to-emerald-500' :
                    story.color === 'pink' ? 'from-pink-500 to-rose-500' :
                    'from-purple-500 to-indigo-500'
                  } rounded-xl flex items-center justify-center text-white`}>
                    {story.icon}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {story.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {story.description}
                  </p>
                  <div className="flex items-center text-sm font-semibold text-gray-500">
                    <FaMapMarkerAlt className="mr-2" />
                    {story.stats}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Impact Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Regional Impact Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our footprint across Ethiopia's diverse regions, creating meaningful change
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalImpact.map((region, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{region.region}</h3>
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaRegSmile className="text-blue-600" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Programs</span>
                    <span className="font-bold text-blue-600">{region.programs}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Beneficiaries</span>
                    <span className="font-bold text-green-600">{region.beneficiaries}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Growth</span>
                    <span className="font-bold text-purple-600">{region.growth}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaShieldAlt className="text-3xl text-white" />
          </div>
          <blockquote className="text-2xl md:text-3xl font-light text-gray-700 mb-6 leading-relaxed">
            "The Ethiopian Women Federation's commitment to transparency and measurable impact 
            has transformed countless lives. Their performance metrics reflect genuine, 
            sustainable change across our communities."
          </blockquote>
          <div className="text-gray-600 font-semibold">
            — Ministry of Women and Social Affairs
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Creating Lasting Impact
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Together, we can empower more women, transform more communities, 
            and build a brighter future for Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Support Our Mission
            </a>
            {/* <a
              href="/programs"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Explore Programs
            </a> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Performance;