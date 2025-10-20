// src/pages/news/News.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUser, FaTag, FaArrowRight, FaShare, FaBookmark } from 'react-icons/fa';
import img from '../../assets/slide11.jpg'
const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "Ethiopian Women Federation Launches New Entrepreneurship Program",
      excerpt: "A groundbreaking initiative to support 5,000 women entrepreneurs across Ethiopia with training, funding, and mentorship...",
      image: img,
      category: "Program Launch",
      date: "2024-03-15",
      author: "Dr. Selamawit Bekele",
      readTime: "3 min read",
      featured: true
    },
    {
      id: 2,
      title: "Partnership Signed with UN Women to Advance Gender Equality",
      excerpt: "Historic collaboration aims to strengthen women's rights and economic empowerment programs in rural communities...",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      category: "Partnership",
      date: "2024-03-12",
      author: "Ato Michael Teshome",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 3,
      title: "Annual Report 2023: Empowering 50,000 Ethiopian Women",
      excerpt: "Comprehensive report highlights achievements in women's economic empowerment, education, and leadership development...",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      category: "Report",
      date: "2024-03-08",
      author: "EWF Research Team",
      readTime: "5 min read",
      featured: false
    },
    {
      id: 4,
      title: "Digital Literacy Program Reaches 10,000 Women in Rural Areas",
      excerpt: "Technology training initiative bridges digital divide, empowering women with essential digital skills for economic participation...",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      category: "Achievement",
      date: "2024-03-05",
      author: "Wrt. Hanna Girma",
      readTime: "3 min read",
      featured: false
    },
    {
      id: 5,
      title: "Women Peace Ambassadors Trained in Conflict Resolution",
      excerpt: "500 women leaders complete intensive peacebuilding training to mediate conflicts in their communities...",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      category: "Training",
      date: "2024-03-01",
      author: "Peace Building Team",
      readTime: "4 min read",
      featured: false
    },
    {
      id: 6,
      title: "New Research: Economic Impact of Women Entrepreneurs in Ethiopia",
      excerpt: "Groundbreaking study reveals women-led businesses contribute significantly to Ethiopia's economic growth...",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      category: "Research",
      date: "2024-02-28",
      author: "Research Department",
      readTime: "6 min read",
      featured: false
    }
  ];

  const categories = [
    { name: "All News", count: 25 },
    { name: "Program Updates", count: 8 },
    { name: "Partnerships", count: 5 },
    { name: "Success Stories", count: 7 },
    { name: "Research", count: 3 },
    { name: "Events", count: 2 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-amber-500 font-bold mb-6">News & Updates</h1>
          <p className="text-xl md:text-2xl max-w-3xl text-red-500 mx-auto leading-relaxed">
            Stay informed about our latest initiatives, achievements, and women empowerment news
          </p>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Featured Article */}
            <div className="lg:col-span-2">
              {newsArticles.filter(article => article.featured).map((article) => (
                <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-64 md:h-80 object-cover"
                  />
                  <div className="p-6 md:p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {article.category}
                      </span>
                      <span className="flex items-center text-gray-500 text-sm">
                        <FaCalendarAlt className="mr-1" />
                        {article.date}
                      </span>
                      <span className="flex items-center text-gray-500 text-sm">
                        <FaUser className="mr-1" />
                        {article.author}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                      {article.title}
                    </h2>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 text-sm">{article.readTime}</span>
                      <div className="flex gap-3">
                        <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold">
                          <FaBookmark /> Save
                        </button>
                        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-700">
                          <FaShare /> Share
                        </button>
                        <button className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300">
                          Read More <FaArrowRight />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar - Categories */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-gray-800">News Categories</h3>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <button
                      key={index}
                      className="flex justify-between items-center w-full p-3 rounded-lg hover:bg-blue-50 transition duration-200 text-left"
                    >
                      <span className="text-gray-700">{category.name}</span>
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                <p className="mb-4 opacity-90">Get the latest news delivered to your inbox</p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                  <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.filter(article => !article.featured).map((article) => (
              <div key={article.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-xs">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-gray-800 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{article.readTime}</span>
                    <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold">
                      Read More <FaArrowRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300 transform hover:scale-105">
              Load More News
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;