// src/pages/resources/ResourceLibrary.jsx
import React, { useState, useEffect } from "react";
import { FaSearch, FaDownload, FaEye, FaFilter, FaBook, FaImages } from "react-icons/fa";
import imgone from "../assets/r1.jpg";
import img2 from "../assets/r2.jpg";
import img3 from "../assets/r3.jpg";
import img4 from "../assets/r4.jpg";
import img5 from "../assets/r5.jpg";
import img6 from "../assets/r6.jpg";
import img7 from "../assets/r7.jpg";
import img8 from "../assets/r8.jpg";
import img9 from "../assets/r9.jpg";
import img10 from "../assets/r10.jpg";
import img11 from "../assets/r11.jpg";
import img12 from "../assets/r12.jpg";
import img13 from "../assets/r13.jpg";
import img14 from "../assets/r14.jpg";
import img15 from "../assets/r15.jpg";
import img16 from "../assets/r16.jpg";
import img17 from "../assets/r17.jpg";
import img18 from "../assets/r1.jpg";
import img19 from "../assets/r19.jpg";
import img20 from "../assets/r20.jpg";
import img21 from "../assets/r21.jpg";
import img22 from "../assets/r22.jpg";
import img23 from "../assets/r23.jpg";
import img24 from "../assets/r24.jpg";
import img25 from "../assets/r25.jpg";
import img26 from "../assets/r26.jpg";
import img27 from "../assets/r27.jpg";
import img28 from "../assets/r28.jpg";
import img29 from "../assets/r29.jpg";
import img30 from "../assets/r30.jpg";

// Import hero background image
import heroBg from "../assets/slide11.jpg"; // Add your hero background image

const ResourceLibrary = () => {
  const [resources, setResources] = useState([]);
  const [displayedResources, setDisplayedResources] = useState([]);
  const [visibleCount, setVisibleCount] = useState(12);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState({});

  // Sample resource data with images
  const sampleResources = [
    {
      id: 1,
      title: "Women Entrepreneurship Guide",
      category: "economic",
      image: imgone,
      type: "pdf",
      downloads: 245,
      views: 1200,
      fileSize: "2.4 MB"
    },
    {
      id: 2,
      title: "Leadership Training Manual",
      category: "training",
      image: img2,
      type: "pdf",
      downloads: 189,
      views: 890,
      fileSize: "1.8 MB"
    },
    {
      id: 3,
      title: "Gender Equality Research",
      category: "research",
      image: img3,
      type: "pdf",
      downloads: 312,
      views: 1500,
      fileSize: "3.1 MB"
    },
    {
      id: 4,
      title: "Small Business Success Stories",
      category: "success",
      image: img4,
      type: "video",
      downloads: 167,
      views: 780,
      fileSize: "15.2 MB"
    },
    {
      id: 5,
      title: "Financial Literacy Handbook",
      category: "economic",
      image: img5,
      type: "pdf",
      downloads: 278,
      views: 1100,
      fileSize: "2.7 MB"
    },
    {
      id: 6,
      title: "Women in Agriculture",
      category: "training",
      image: img6,
      type: "pdf",
      downloads: 198,
      views: 920,
      fileSize: "1.9 MB"
    },
    {
      id: 7,
      title: "Community Development Framework",
      category: "research",
      image: img7,
      type: "pdf",
      downloads: 156,
      views: 680,
      fileSize: "2.1 MB"
    },
    {
      id: 8,
      title: "Digital Skills Training",
      category: "training",
      image: img8,
      type: "video",
      downloads: 223,
      views: 1050,
      fileSize: "12.5 MB"
    },
    {
      id: 9,
      title: "Women's Health Awareness",
      category: "health",
      image: img9,
      type: "pdf",
      downloads: 334,
      views: 1600,
      fileSize: "3.3 MB"
    },
    {
      id: 10,
      title: "Legal Rights Handbook",
      category: "legal",
      image: img10,
      type: "pdf",
      downloads: 289,
      views: 1350,
      fileSize: "2.9 MB"
    },
    {
      id: 11,
      title: "Entrepreneur Success Gallery",
      category: "success",
      image: img11,
      type: "image",
      downloads: 145,
      views: 720,
      fileSize: "4.2 MB"
    },
    {
      id: 12,
      title: "Market Analysis Report",
      category: "research",
      image: img12,
      type: "pdf",
      downloads: 176,
      views: 810,
      fileSize: "1.7 MB"
    },
    {
      id: 13,
      title: "Vocational Training Guide",
      category: "training",
      image: img13,
      type: "pdf",
      downloads: 201,
      views: 950,
      fileSize: "2.0 MB"
    },
    {
      id: 14,
      title: "Women in Technology",
      category: "success",
      image: img14,
      type: "video",
      downloads: 189,
      views: 890,
      fileSize: "18.3 MB"
    },
    {
      id: 15,
      title: "Mental Health Resources",
      category: "health",
      image: img15,
      type: "pdf",
      downloads: 267,
      views: 1250,
      fileSize: "2.6 MB"
    },
    {
      id: 16,
      title: "Business Plan Template",
      category: "economic",
      image: img16,
      type: "pdf",
      downloads: 312,
      views: 1480,
      fileSize: "3.1 MB"
    },
    {
      id: 17,
      title: "Leadership Conference Photos",
      category: "events",
      image: img17,
      type: "image",
      downloads: 134,
      views: 650,
      fileSize: "5.8 MB"
    },
    {
      id: 18,
      title: "Social Enterprise Models",
      category: "economic",
      image: img18,
      type: "pdf",
      downloads: 228,
      views: 1020,
      fileSize: "2.2 MB"
    },
    {
      id: 19,
      title: "Women's Rights Advocacy",
      category: "legal",
      image: img19,
      type: "pdf",
      downloads: 295,
      views: 1400,
      fileSize: "2.9 MB"
    },
    {
      id: 20,
      title: "Agricultural Best Practices",
      category: "training",
      image: img20,
      type: "pdf",
      downloads: 178,
      views: 830,
      fileSize: "1.8 MB"
    },
    {
      id: 21,
      title: "Digital Marketing Guide",
      category: "training",
      image: img21,
      type: "pdf",
      downloads: 245,
      views: 1150,
      fileSize: "2.4 MB"
    },
    {
      id: 22,
      title: "Success Story: Handicraft Business",
      category: "success",
      image: img22,
      type: "video",
      downloads: 156,
      views: 740,
      fileSize: "14.7 MB"
    },
    {
      id: 23,
      title: "Health and Nutrition Guide",
      category: "health",
      image: img23,
      type: "pdf",
      downloads: 289,
      views: 1320,
      fileSize: "2.8 MB"
    },
    {
      id: 24,
      title: "Legal Aid Services Directory",
      category: "legal",
      image: img24,
      type: "pdf",
      downloads: 201,
      views: 910,
      fileSize: "2.0 MB"
    },
    {
      id: 25,
      title: "Microfinance Opportunities",
      category: "economic",
      image: img25,
      type: "pdf",
      downloads: 234,
      views: 1100,
      fileSize: "2.3 MB"
    },
    {
      id: 26,
      title: "Childcare Support Programs",
      category: "health",
      image: img26,
      type: "pdf",
      downloads: 187,
      views: 850,
      fileSize: "1.9 MB"
    },
    {
      id: 27,
      title: "Networking Event Photos",
      category: "events",
      image: img27,
      type: "image",
      downloads: 156,
      views: 720,
      fileSize: "6.1 MB"
    },
    {
      id: 28,
      title: "Career Development Guide",
      category: "training",
      image: img28,
      type: "pdf",
      downloads: 278,
      views: 1250,
      fileSize: "2.7 MB"
    },
    {
      id: 29,
      title: "Women in Leadership Study",
      category: "research",
      image: img29,
      type: "pdf",
      downloads: 198,
      views: 920,
      fileSize: "2.0 MB"
    },
    {
      id: 30,
      title: "Community Workshop Materials",
      category: "training",
      image: img30,
      type: "pdf",
      downloads: 223,
      views: 1050,
      fileSize: "2.2 MB"
    }
  ];

  const categories = [
    { value: "all", label: "All Resources", count: sampleResources.length },
    { value: "economic", label: "Economic Empowerment", count: sampleResources.filter(r => r.category === "economic").length },
    { value: "training", label: "Training Materials", count: sampleResources.filter(r => r.category === "training").length },
    { value: "research", label: "Research Papers", count: sampleResources.filter(r => r.category === "research").length },
    { value: "success", label: "Success Stories", count: sampleResources.filter(r => r.category === "success").length },
    { value: "health", label: "Health & Wellness", count: sampleResources.filter(r => r.category === "health").length },
    { value: "legal", label: "Legal Resources", count: sampleResources.filter(r => r.category === "legal").length },
    { value: "events", label: "Events & Gallery", count: sampleResources.filter(r => r.category === "events").length }
  ];

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setResources(sampleResources);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Filter resources based on search and category
    let filtered = resources;
    
    if (searchTerm) {
      filtered = filtered.filter(resource =>
        resource.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== "all") {
      filtered = filtered.filter(resource => resource.category === selectedCategory);
    }
    
    setDisplayedResources(filtered.slice(0, visibleCount));
  }, [resources, searchTerm, selectedCategory, visibleCount]);

  // Function to download image
  const downloadImage = async (resource) => {
    setDownloading(prev => ({ ...prev, [resource.id]: true }));
    
    try {
      // Create a temporary anchor element
      const link = document.createElement('a');
      link.href = resource.image;
      
      // Get the file extension from the image source
      const fileExtension = resource.image.split('.').pop();
      
      // Set the download attribute with a proper filename
      link.download = `${resource.title.replace(/\s+/g, '_')}.${fileExtension}`;
      
      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Simulate download delay
      setTimeout(() => {
        setDownloading(prev => ({ ...prev, [resource.id]: false }));
        
        // Update download count (in a real app, this would be an API call)
        setResources(prev => 
          prev.map(r => 
            r.id === resource.id 
              ? { ...r, downloads: r.downloads + 1 }
              : r
          )
        );
      }, 1000);
      
    } catch (error) {
      console.error('Download failed:', error);
      setDownloading(prev => ({ ...prev, [resource.id]: false }));
    }
  };

  // Function to preview image
  const previewImage = (resource) => {
    window.open(resource.image, '_blank');
  };

  const loadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'pdf': return '📄';
      case 'video': return '🎥';
      case 'image': return '🖼️';
      default: return '📁';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      economic: 'bg-green-100 text-green-800',
      training: 'bg-blue-100 text-blue-800',
      research: 'bg-purple-100 text-purple-800',
      success: 'bg-yellow-100 text-yellow-800',
      health: 'bg-pink-100 text-pink-800',
      legal: 'bg-red-100 text-red-800',
      events: 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section with Local Background Image */}
      <section 
        className="relative py-20 text-white overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto px-4 text-center z-10">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <FaBook className="text-3xl" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Resource Library</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Access our comprehensive collection of training materials, research papers, and success stories
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="font-semibold">{sampleResources.length}+</span> Resources Available
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="font-semibold">
                {sampleResources.reduce((acc, curr) => acc + curr.downloads, 0)}+
              </span> Total Downloads
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <FaFilter className="text-gray-600" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          {/* Results Count */}
          <div className="flex justify-between items-center mb-8">
            <p className="text-gray-600">
              Showing {displayedResources.length} of {resources.filter(r => 
                (selectedCategory === "all" || r.category === selectedCategory) &&
                (searchTerm === "" || r.title.toLowerCase().includes(searchTerm.toLowerCase()))
              ).length} resources
            </p>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayedResources.map(resource => (
              <div
                key={resource.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-sm">
                    {getTypeIcon(resource.type)}
                  </div>
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                    {resource.fileSize}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(resource.category)}`}>
                      {categories.find(c => c.value === resource.category)?.label.split(' ')[0]}
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-800 mb-3 line-clamp-2 leading-tight">
                    {resource.title}
                  </h3>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-500 mt-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <FaDownload className="text-green-500" />
                        {resource.downloads}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaEye className="text-blue-500" />
                        {resource.views}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-4">
                    <button 
                      onClick={() => downloadImage(resource)}
                      disabled={downloading[resource.id]}
                      className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold transition duration-300 text-sm ${
                        downloading[resource.id] 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-purple-500 hover:bg-purple-600 text-white'
                      }`}
                    >
                      {downloading[resource.id] ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Downloading...
                        </>
                      ) : (
                        <>
                          <FaDownload />
                          Download
                        </>
                      )}
                    </button>
                    <button 
                      onClick={() => previewImage(resource)}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300 text-sm flex items-center gap-2"
                    >
                      <FaEye />
                      Preview
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < resources.filter(r => 
            (selectedCategory === "all" || r.category === selectedCategory) &&
            (searchTerm === "" || r.title.toLowerCase().includes(searchTerm.toLowerCase()))
          ).length && (
            <div className="text-center mt-12">
              <button
                onClick={loadMore}
                className="bg-white text-purple-600 border border-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Load More Resources
              </button>
            </div>
          )}

          {/* No Results Message */}
          {displayedResources.length === 0 && (
            <div className="text-center py-12">
              <FaImages className="text-4xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No resources found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Contribute to Our Resource Library
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Share your knowledge and resources to help empower more women across Ethiopia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105">
              Submit Resource
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition transform hover:scale-105">
              Request Resource
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourceLibrary;