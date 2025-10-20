// src/pages/economic/MediaAdvocacy.jsx
import React from 'react';
import { FaBullhorn, FaVideo, FaNewspaper, FaMicrophone, FaPenFancy, FaShareAlt, FaHeart, FaInfoCircle } from 'react-icons/fa';
import img from '../../assets/r13.jpg';

const MediaAdvocacy = () => {
  const advocacyAreas = [
    {
      icon: <FaBullhorn className="text-4xl" />,
      title: "Policy Advocacy",
      description: "Influencing gender-sensitive policies and legislation",
      campaigns: ["Women's Rights Bill", "Gender Equality Policy", "Anti-GBV Laws"]
    },
    {
      icon: <FaVideo className="text-4xl" />,
      title: "Media Campaigns",
      description: "Awareness campaigns through various media channels",
      campaigns: ["Digital Stories", "TV Programs", "Radio Shows"]
    },
    {
      icon: <FaNewspaper className="text-4xl" />,
      title: "Press Engagement",
      description: "Media relations and press coverage for women's issues",
      campaigns: ["Press Conferences", "Media Briefings", "Op-Eds"]
    },
    {
      icon: <FaMicrophone className="text-4xl" />,
      title: "Public Speaking",
      description: "Training women leaders as effective communicators",
      campaigns: ["Speaker Training", "Public Forums", "Community Talks"]
    },
    {
      icon: <FaPenFancy className="text-4xl" />,
      title: "Content Creation",
      description: "Developing advocacy materials and publications",
      campaigns: ["Research Papers", "Policy Briefs", "Success Stories"]
    },
    {
      icon: <FaShareAlt className="text-4xl" />,
      title: "Social Media",
      description: "Digital advocacy and online awareness raising",
      campaigns: ["#WomenEmpowermentET", "Online Campaigns", "Digital Stories"]
    }
  ];

  const recentCampaigns = [
    {
      title: "Women's Economic Empowerment Bill",
      status: "Ongoing",
      impact: "Policy change in progress",
      supporters: "10,000+"
    },
    {
      title: "End Gender-Based Violence",
      status: "Active",
      impact: "Awareness nationwide",
      supporters: "25,000+"
    },
    {
      title: "Digital Rights for Women",
      status: "Completed",
      impact: "Policy adopted",
      supporters: "5,000+"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-r from-red-600 to-pink-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1531058020387-3be344556be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Media & Advocacy Corner</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Amplifying women's voices and advocating for gender equality in Ethiopia
          </p>
        </div>
      </section>

      {/* Advocacy Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">Voice for Change</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our media and advocacy initiatives empower Ethiopian women to speak up,
                influence policies, and shape public discourse. Through strategic campaigns
                and media engagement, we ensure women's issues are heard and addressed at
                all levels of society.
              </p>
              <div className="bg-purple-50 rounded-2xl p-6 mb-6 border-l-4 border-purple-500">
                <h3 className="text-xl font-bold mb-3 text-purple-800">Advocacy Impact</h3>
                <ul className="space-y-2 text-purple-700">
                  <li>• Policy changes supporting women's rights</li>
                  <li>• Increased media coverage of women's issues</li>
                  <li>• Empowered women leaders and spokespersons</li>
                  <li>• Public awareness on gender equality</li>
                  <li>• Stronger women's movement in Ethiopia</li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <img
                src={img}
                alt="Media Advocacy"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Advocacy Reach</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Media Partnerships</span>
                  <span className="font-bold text-red-600">25+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Policy Changes</span>
                  <span className="font-bold text-red-600">15+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Campaigns Launched</span>
                  <span className="font-bold text-red-600">50+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">People Reached</span>
                  <span className="font-bold text-red-600">2M+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advocacy Areas */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Advocacy Focus Areas</h2>
            <p className="text-xl text-gray-600">Strategic approaches to amplify women's voices</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advocacyAreas.map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mb-4">
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-700">Active Campaigns:</h4>
                  <ul className="space-y-1">
                    {area.campaigns.map((campaign, campaignIndex) => (
                      <li key={campaignIndex} className="text-gray-600 flex items-center">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                        {campaign}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-end mt-4 space-x-3 text-purple-600">
                  <FaHeart className="cursor-pointer hover:text-red-500 transition" title="Like" />
                  <FaShareAlt className="cursor-pointer hover:text-blue-500 transition" title="Share" />
                  <FaInfoCircle className="cursor-pointer hover:text-gray-700 transition" title="More Info" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Campaigns */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Current Advocacy Campaigns</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentCampaigns.map((campaign, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-purple-500 hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-gray-800">{campaign.title}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span
                      className={`font-semibold ${
                        campaign.status === 'Ongoing'
                          ? 'text-yellow-600'
                          : campaign.status === 'Active'
                          ? 'text-purple-600'
                          : 'text-blue-600'
                      }`}
                    >
                      {campaign.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Impact:</span>
                    <span className="font-semibold text-purple-600">{campaign.impact}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Supporters:</span>
                    <span className="font-semibold text-purple-600">{campaign.supporters}</span>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 text-purple-600">
                  <FaHeart className="cursor-pointer hover:text-red-500 transition" title="Support" />
                  <FaShareAlt className="cursor-pointer hover:text-blue-500 transition" title="Share" />
                  <FaInfoCircle className="cursor-pointer hover:text-gray-700 transition" title="Learn More" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Empower Through Awareness</h2>
          <p className="text-lg mb-8">
            Spread awareness and inspire others to stand for gender equality.  
            Every voice counts in shaping a fairer future.
          </p>
          <div className="flex justify-center space-x-6 text-3xl">
            <FaShareAlt className="cursor-pointer hover:text-yellow-300 transition" title="Share Awareness" />
            <FaHeart className="cursor-pointer hover:text-red-400 transition" title="Show Support" />
            <FaBullhorn className="cursor-pointer hover:text-green-300 transition" title="Raise Your Voice" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default MediaAdvocacy;
