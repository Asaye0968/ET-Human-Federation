// src/pages/peacebuilding/PeaceBuildingPage.jsx
import React from "react";
import { jsPDF } from "jspdf";
import { 
  FaDove, 
  FaHandsHelping, 
  FaGlobe, 
  FaUsers, 
  FaLeaf, 
  FaHandshake, 
  FaCheckCircle, 
  FaFileDownload,
  FaHeart,
  FaShieldAlt,
  FaGraduationCap,
  FaBalanceScale,
  FaChartLine,
  FaTree
} from "react-icons/fa";
import heroImg from "../../assets/slide11.jpg";
import card1 from "../../assets/r11.jpg";
import card2 from "../../assets/r5.jpg";
import card3 from "../../assets/r4.jpg";
import card4 from "../../assets/r20.jpg";
import card5 from "../../assets/r21.jpg";
import card6 from "../../assets/r22.jpg";

const PeaceBuildingPage = () => {
  const peaceAreas = [
    { icon: <FaDove className="text-3xl" />, title: "Conflict Resolution", description: "Promoting peaceful resolution of disputes at the community level.", img: card1 },
    { icon: <FaHandsHelping className="text-3xl" />, title: "Community Engagement", description: "Building trust and collaboration within local communities.", img: card2 },
    { icon: <FaGlobe className="text-3xl" />, title: "Global Advocacy", description: "Connecting with international peace initiatives and networks.", img: card3 },
    { icon: <FaUsers className="text-3xl" />, title: "Youth Empowerment", description: "Engaging young leaders to promote peace and unity.", img: card4 },
    { icon: <FaLeaf className="text-3xl" />, title: "Environmental Peace", description: "Addressing conflicts arising from natural resources.", img: card5 },
    { icon: <FaHandshake className="text-3xl" />, title: "Partnerships", description: "Collaborating with organizations to strengthen peacebuilding.", img: card6 },
  ];

  // New text cards data
  const textCards = [
    {
      title: "Dialogue Forums",
      content: "Regular community dialogue sessions that bring together diverse groups to discuss issues, build understanding, and find common ground for peaceful coexistence.",
      bgColor: "bg-blue-50",
      borderColor: "border-l-blue-500"
    },
    {
      title: "Peace Education",
      content: "Comprehensive peace education programs in schools and communities teaching conflict resolution skills, empathy, and cultural understanding.",
      bgColor: "bg-green-50",
      borderColor: "border-l-green-500"
    },
    {
      title: "Reconciliation Programs",
      content: "Structured reconciliation processes that help communities heal from past conflicts and build foundations for sustainable peace.",
      bgColor: "bg-purple-50",
      borderColor: "border-l-purple-500"
    },
    {
      title: "Early Warning Systems",
      content: "Community-based monitoring and reporting systems that identify potential conflicts early, allowing for timely intervention and prevention.",
      bgColor: "bg-orange-50",
      borderColor: "border-l-orange-500"
    }
  ];

  // New icon cards data
  const iconCards = [
    {
      icon: <FaHeart className="text-3xl text-red-500" />,
      title: "Social Cohesion",
      description: "Building strong, inclusive communities where diversity is celebrated as strength"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-blue-500" />,
      title: "Protection",
      description: "Ensuring safety and security for vulnerable groups in conflict-affected areas"
    },
    {
      icon: <FaGraduationCap className="text-3xl text-green-500" />,
      title: "Capacity Building",
      description: "Training local peace champions with skills for mediation and dialogue"
    },
    {
      icon: <FaBalanceScale className="text-3xl text-purple-500" />,
      title: "Justice & Equality",
      description: "Promoting fair access to resources and equal opportunities for all"
    },
    {
      icon: <FaChartLine className="text-3xl text-teal-500" />,
      title: "Sustainable Development",
      description: "Linking peacebuilding with economic growth and community development"
    },
    {
      icon: <FaTree className="text-3xl text-emerald-500" />,
      title: "Cultural Preservation",
      description: "Protecting traditional conflict resolution mechanisms and cultural heritage"
    }
  ];

  // ✅ PDF Generator Function
  const generatePDF = () => {
    const doc = new jsPDF();
    const lineSpacing = 10;
    let y = 20;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(30, 50, 120);
    doc.text("Peace Building Program Report (2025–2029)", 20, y);
    y += lineSpacing * 1.5;

    // Introduction
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text(
      "This report outlines Ethiopia's Peace Building Program initiatives between 2025 and 2029, focusing on community resilience, conflict prevention, and inclusive dialogue.",
      20,
      y,
      { maxWidth: 170 }
    );
    y += lineSpacing * 3;

    // Section 1
    doc.setFontSize(14);
    doc.setTextColor(40, 70, 140);
    doc.text("1. Key Objectives", 20, y);
    y += lineSpacing;
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const objectives = [
      "Promote sustainable peace and social cohesion.",
      "Empower youth and women in peace initiatives.",
      "Enhance environmental conflict management.",
      "Strengthen institutional partnerships for peace.",
    ];
    objectives.forEach((obj) => {
      doc.text(`• ${obj}`, 25, y);
      y += lineSpacing;
    });

    // Section 2
    y += lineSpacing / 2;
    doc.setFontSize(14);
    doc.setTextColor(40, 70, 140);
    doc.text("2. Strategic Focus Areas", 20, y);
    y += lineSpacing;

    const areas = [
      "Conflict Resolution and Mediation",
      "Community Engagement and Dialogue",
      "Global and Regional Peace Advocacy",
      "Youth Leadership for Peace",
      "Environmental Harmony and Sustainability",
    ];
    doc.setFontSize(12);
    areas.forEach((a) => {
      doc.text(`• ${a}`, 25, y);
      y += lineSpacing;
    });

    // Section 3
    y += lineSpacing / 2;
    doc.setFontSize(14);
    doc.setTextColor(40, 70, 140);
    doc.text("3. Program Achievements (2025–2029)", 20, y);
    y += lineSpacing;

    doc.setFontSize(12);
    const achievements = [
      "500+ community conflicts resolved through mediation.",
      "1200+ youth trained in peace and leadership programs.",
      "30+ sustainable projects initiated for environmental harmony.",
      "Increased participation of women in peace committees by 40%.",
    ];
    achievements.forEach((a) => {
      doc.text(`• ${a}`, 25, y);
      y += lineSpacing;
    });

    // Section 4
    y += lineSpacing / 2;
    doc.setFontSize(14);
    doc.setTextColor(40, 70, 140);
    doc.text("4. Future Outlook (2029 and Beyond)", 20, y);
    y += lineSpacing;

    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text(
      "Our goal is to institutionalize peacebuilding processes at national and community levels through sustained partnerships, education, and innovation.",
      20,
      y,
      { maxWidth: 170 }
    );

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Generated by Ethiopian Peace Initiative © 2025", 20, 280);

    // Save
    doc.save("Peace_Building_Report_2025-2029.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section
        className="bg-gradient-to-r from-green-700 to-blue-700 text-white py-20"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundBlendMode: "overlay",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Peace Building Initiatives
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            Fostering harmony, dialogue, and unity across communities in Ethiopia.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The Peace Building program empowers communities and individuals to
              resolve conflicts peacefully, collaborate for development, and
              build a harmonious society.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">
                Key Focus
              </h3>
              <ul className="space-y-2 text-gray-700">
                {[
                  "Community-led conflict resolution",
                  "Youth and women engagement in peacebuilding",
                  "Environmental conflict mitigation",
                  "Strengthened local governance and partnerships",
                  "Awareness campaigns for social cohesion",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center">
                    <FaCheckCircle className="text-blue-600 mr-2" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition duration-300">
            <img src={card1} alt="Peace Project" className="w-full h-64 object-cover" />
            <div className="p-6 bg-white">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                Peace Report Summary (2025–2029)
              </h3>
              <p className="text-gray-600 mb-6">
                Download the official peacebuilding report summarizing Ethiopia's key programs,
                impacts, and future outlook.
              </p>
              <button
                onClick={generatePDF}
                className="inline-flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all"
              >
                <FaFileDownload className="mr-2" /> Generate PDF Report
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Text Cards Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Approach to Peacebuilding
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {textCards.map((card, index) => (
              <div 
                key={index}
                className={`${card.bgColor} ${card.borderColor} border-l-4 rounded-lg p-6 shadow-md hover:shadow-lg transition duration-300`}
              >
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Icon Cards Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Pillars of Peace
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Our comprehensive approach integrates multiple dimensions to build sustainable peace
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {iconCards.map((card, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition duration-300 border border-gray-100 text-center"
              >
                <div className="flex justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Original Peace Areas Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Focus Areas
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Exploring the key domains where we concentrate our peacebuilding efforts
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {peaceAreas.map((area, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
              >
                <img 
                  src={area.img} 
                  alt={area.title} 
                  className="w-full h-40 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <div className="text-blue-600 mr-3">
                      {area.icon}
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {area.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PeaceBuildingPage;