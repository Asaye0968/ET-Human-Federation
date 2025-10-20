import React from "react";
import { FaUsers, FaMapMarkerAlt, FaPenFancy, FaBalanceScale } from "react-icons/fa";
import img2 from'../../assets/r25.jpg'
import img1 from'../../assets/r24.jpg'
import img3 from'../../assets/r23.jpg'
import img4 from'../../assets/r22.jpg'
import img5 from'../../assets/r21.jpg'
import img6 from'../../assets/r20.jpg'
import img7 from'../../assets/r19.jpg'
import img8 from'../../assets/r17.jpg'
import img9 from'../../assets/r16.jpg'
import img10 from'../../assets/r15.jpg'
import img11 from'../../assets/r14.jpg'
import img12 from'../../assets/r13.jpg'
import img13 from'../../assets/r12.jpg'
import img14 from'../../assets/r10.jpg'
import img15 from'../../assets/r9.jpg'
import { image } from "framer-motion/client";


const regions = [
  { 
    id: 1,
    name: "Addis Ababa Women Association", 
    description: "Active association supporting women empowerment programs in the capital city.",
    // image: "https://images.unsplash.com/photo-1593081891731-fda0877988da?auto=format&fit=crop&w=500&q=80", // Addis Ababa cityscape
    image:img2,
    subAssociations: [
      { name: "Ethiopian Women Writer Association", icon: FaPenFancy },
      { name: "Ethiopian Women Lawyer Association", icon: FaBalanceScale }
    ]
  },
  { 
    id: 2,
    name: "Dire Dawa Region Women Association", 
    description: "Strengthening local women networks and resource access in Dire Dawa.",
    // image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=500&q=80", // Ethiopian market
    image:img1,
  },
  { 
    id: 3,
    name: "Afar Region Women Association", 
    description: "Focused on education and health initiatives for women and girls in Afar region.",
    // image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=500&q=80", // Ethiopian landscape
        image:img3,

  },
  { 
    id: 4,
    name: "Somali Regional Women Association", 
    description: "Improving literacy and vocational opportunities for women in Somali region.",
    // image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=500&q=80", // African women
        image:img4,

  },
  { 
    id: 5,
    name: "Benishangul Gumuz Region Women Association", 
    description: "Community development and advocacy for women's rights in Benishangul Gumuz.",
    // image: "https://images.unsplash.com/photo-1551818250-8e0d0d5f096c?auto=format&fit=crop&w=500&q=80", // Rural community
        image:img5,

  },
  { 
    id: 6,
    name: "Amhara Region Women Association", 
    description: "Promotes economic empowerment and vocational training for women in Amhara.",
    // image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=500&q=80", // Cultural scene
    image:img6,
  },
  { 
    id: 7,
    name: "Gambella Region Women Association", 
    description: "Implementing peace-building and social cohesion programs in Gambella.",
    // image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=500&q=80", // Community
        image:img7,

  },
  { 
    id: 8,
    name: "Hareri Region Women Association", 
    description: "Supporting cultural and educational initiatives for women in Hareri region.",
    image:img8,
  },
  { 
    id: 9,
    name: "South Ethiopia Women Association", 
    description: "Focusing on inclusive development and community empowerment in Southern regions.",
    image:img9,
  },
  { 
    id: 10,
    name: "Tigray Region Women Association", 
    description: "Supporting women-led entrepreneurship and economic growth in Tigray.",
    image:img10,
  },
  { 
    id: 11,
    name: "Central Ethiopia Women Association", 
    description: "Empowering women through various development initiatives in Central Ethiopia.",
    image:img11,
  },
  { 
    id: 12,
    name: "Sidama Region Women Association", 
    description: "Promotes youth and women leadership programs in Sidama region.",
    image:img12,
  },
  { 
    id: 13,
    name: "Southwest Region Women Association", 
    description: "Encouraging education and social participation for women in Southwest region.",
    image:img13,
  },
   { 
    id: 14,
    name: "Afar Region Women Association", 
    description: "Encouraging education and social participation for women in Southwest region.",
    image:img14,
  }
];

const RegionalMembers = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section
        className="relative flex items-center justify-center text-center text-white"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full bg-purple-900/70 py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
              Regional Members
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Ethiopian Women Federation's 13 regional associations working together for women empowerment across Ethiopia.
            </p>
            <div className="mt-6 flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <FaUsers className="text-2xl" />
                <span className="text-xl font-semibold">13 Regions</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-2xl" />
                <span className="text-xl font-semibold">Nationwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Our Regional Associations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Each regional association contributes to promoting women's rights, education, economic development, and social cohesion across Ethiopia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regions.map((region) => (
              <div
                key={region.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
              >
                {/* Region Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={region.image}
                    alt={region.name}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                
                {/* Region Content */}
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <FaMapMarkerAlt className="text-purple-600 text-xl mt-1 flex-shrink-0" />
                    <h3 className="text-xl font-bold text-gray-800">{region.name}</h3>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {region.description}
                  </p>

                  {/* Sub-associations for Addis Ababa */}
                  {region.subAssociations && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <h4 className="font-semibold text-gray-700 mb-3">Professional Associations:</h4>
                      <div className="space-y-2">
                        {region.subAssociations.map((sub, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                            <sub.icon className="text-purple-500 flex-shrink-0" />
                            <span>{sub.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <button className="w-full mt-4 bg-purple-500 text-white py-2 rounded-lg font-semibold hover:bg-purple-600 transition duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">13</div>
              <div className="text-gray-600 font-medium">Regional Associations</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">9M+</div>
              <div className="text-gray-600 font-medium">Women Reached</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">100+</div>
              <div className="text-gray-600 font-medium">Programs</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">11</div>
              <div className="text-gray-600 font-medium">Years of Service</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Join Your Regional Association
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Become an active member of the Ethiopian Women Federation in your region and contribute to meaningful change in your community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-purple-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
            >
              Get Involved
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RegionalMembers;