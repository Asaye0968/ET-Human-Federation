import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaMapMarkerAlt, FaFlag, FaHandsHelping, FaChartLine, FaBalanceScale } from "react-icons/fa";

const About = () => {
  const stats = [
    { icon: FaUsers, number: "9M+", label: "Women Reached" },
    { icon: FaMapMarkerAlt, number: "14", label: "Regional Associations" },
    { icon: FaFlag, number: "2008", label: "Established" },
    { icon: FaHandsHelping, number: "1000+", label: "Programs Implemented" },
  ];

  const achievements = [
    {
      icon: FaChartLine,
      title: "Economic Empowerment",
      description: "Women's participation in wealth creation through entrepreneurship and skills development"
    },
    {
      icon: FaBalanceScale,
      title: "Legal Advocacy",
      description: "Protection of women's rights based on Article 35 of FDRE Constitution"
    },
    {
      icon: FaUsers,
      title: "Political Participation",
      description: "Increased women's involvement in decision-making processes at all levels"
    },
    {
      icon: FaHandsHelping,
      title: "Social Development",
      description: "Community-based programs addressing women's specific needs and challenges"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <motion.section
        className="relative py-20 px-6 text-center text-white bg-gradient-to-r from-purple-600 to-pink-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-6"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            About Ethiopian Women's Federation
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl font-light mb-8 leading-relaxed"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Empowering Women Across Ethiopia Since 2008
          </motion.p>
        </div>
      </motion.section>

      {/* Main Content Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Founding Story */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Foundation</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  <strong>Ethiopian Women's Federation (EWF)</strong> is established in 2008 with the aim to enable women in Ethiopia to ensure their advantages and civic rights in a well-organized, self-driven and voluntarily oriented commitments across the entire regional states and city administrations of the Country.
                </p>
                
                <p className="text-lg">
                  It is a plain truth that the human and democratic rights of women are stated in Article 35 of the FDRE Constitution. Hence the EWF has been exerting unreserved efforts in the past decade based on this confirmatory legislative framework, and recorded visible achievements that can be itemized in terms of their economic, social and political benefits.
                </p>

                <p className="text-lg">
                  The Federation has been working strongly in the organization of its constituents to facilitate its efforts in addressing the needs of women. Accordingly EWF could reach more than 9 million women constituted in Kebele, Woreda, Zone, and regional and national arrangements.
                </p>
              </div>
            </motion.div>

            {/* Constitutional Framework */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-purple-500"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <FaBalanceScale className="text-3xl text-purple-600" />
                <h3 className="text-2xl font-bold text-gray-800">Constitutional Foundation</h3>
              </div>
              
              <div className="space-y-4">
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Article 35 of FDRE Constitution</h4>
                  <p className="text-purple-700 text-sm">
                    Guarantees the human and democratic rights of women, providing the legal foundation for EWF's advocacy and empowerment work.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-700">Our Legal Framework:</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Women's rights protection and promotion
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Gender equality advocacy
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Civic rights enforcement
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Democratic participation
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <stat.icon className="text-2xl" />
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section> */}

      {/* Achievements Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Key Achievements</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visible impacts recorded across economic, social, and political dimensions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
              >
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4">
                  <achievement.icon className="text-2xl items-center" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{achievement.title}</h3>
                <p className="text-gray-600 leading-relaxed">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Reach</h2>
            <p className="text-xl text-gray-600">Structured presence across all administrative levels</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold mb-2">National</div>
                <div className="text-sm opacity-90">Headquarters</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-2">Regional</div>
                <div className="text-sm opacity-90">14 States</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-2">Zonal</div>
                <div className="text-sm opacity-90">Multiple Zones</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-2">Woreda</div>
                <div className="text-sm opacity-90">Local Districts</div>
              </div>
              <div>
                <div className="text-2xl font-bold mb-2">Kebele</div>
                <div className="text-sm opacity-90">Community Level</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;