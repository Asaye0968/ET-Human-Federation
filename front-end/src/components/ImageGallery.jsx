import React, { useState } from "react";
import {
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// 🖼️ Import all 30 images
import img1 from "../assets/r1.jpg";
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
import img18 from "../assets/slide11.jpg";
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

const ImageGallery = () => {
  const galleryImages = [
    { id: 1, title: "Empowerment Workshop", image: img1, category: "training" },
    { id: 2, title: "Leadership Summit", image: img2, category: "events" },
    { id: 3, title: "Entrepreneurship Bootcamp", image: img3, category: "success" },
    { id: 4, title: "Community Awareness", image: img4, category: "health" },
    { id: 5, title: "Financial Literacy Program", image: img5, category: "economic" },
    { id: 6, title: "Digital Innovation Seminar", image: img6, category: "training" },
    { id: 7, title: "Women in Agriculture", image: img7, category: "economic" },
    { id: 8, title: "Skill Development", image: img8, category: "training" },
    { id: 9, title: "Health and Wellness", image: img9, category: "health" },
    { id: 10, title: "Legal Rights Session", image: img10, category: "legal" },
    { id: 11, title: "Success Stories", image: img11, category: "success" },
    { id: 12, title: "Networking Event", image: img12, category: "events" },
    { id: 13, title: "Social Enterprise Fair", image: img13, category: "economic" },
    { id: 14, title: "Digital Skills Training", image: img14, category: "training" },
    { id: 15, title: "Mental Health Campaign", image: img15, category: "health" },
    { id: 16, title: "Legal Aid Forum", image: img16, category: "legal" },
    { id: 17, title: "Leadership Conference", image: img17, category: "events" },
    { id: 18, title: "Entrepreneur Meet-up", image: img18, category: "success" },
    { id: 19, title: "Vocational Training", image: img19, category: "training" },
    { id: 20, title: "Community Health Day", image: img20, category: "health" },
    { id: 21, title: "Research & Development", image: img21, category: "economic" },
    { id: 22, title: "Success Gallery", image: img22, category: "success" },
    { id: 23, title: "Health Expo", image: img23, category: "health" },
    { id: 24, title: "Legal Awareness", image: img24, category: "legal" },
    { id: 25, title: "Economic Empowerment", image: img25, category: "economic" },
    { id: 26, title: "Workshop Series", image: img26, category: "training" },
    { id: 27, title: "Team Collaboration", image: img27, category: "events" },
    { id: 28, title: "Innovation Conference", image: img28, category: "events" },
    { id: 29, title: "Digital Transformation", image: img29, category: "training" },
    { id: 30, title: "Community Support Program", image: img30, category: "success" },
  ];

  const categories = [
    { value: "all", label: "All" },
    { value: "events", label: "Events" },
    { value: "training", label: "Training" },
    { value: "success", label: "Success Stories" },
    { value: "economic", label: "Economic Empowerment" },
    { value: "health", label: "Health & Wellness" },
    { value: "legal", label: "Legal Awareness" },
  ];

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const visibleImages = filteredImages.slice(0, visibleCount);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () =>
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  const prevImage = () =>
    setLightboxIndex(
      (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
    );

  const loadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const showLess = () => {
    setVisibleCount(8);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-8 text-pink-700">
        Our Photo Gallery
      </h2>

      {/* Category Filter */}
      <div className="flex justify-center flex-wrap gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => {
              setSelectedCategory(cat.value);
              setVisibleCount(8); // reset on category change
            }}
            className={`px-4 py-2 rounded-full border transition-all text-sm sm:text-base font-medium ${
              selectedCategory === cat.value
                ? "bg-pink-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-pink-100"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {visibleImages.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(index)}
            className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
              <p className="text-white text-lg font-semibold text-center px-3">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Load More / Show Less Buttons */}
      <div className="flex justify-center mt-10">
        {visibleCount < filteredImages.length ? (
          <button
            onClick={loadMore}
            className="px-6 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition-all"
          >
            Load More
          </button>
        ) : (
          filteredImages.length > 8 && (
            <button
              onClick={showLess}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-full hover:bg-gray-300 transition-all"
            >
              Show Less
            </button>
          )
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 transition-all">
          <button
            className="absolute top-6 right-6 text-white text-3xl hover:text-pink-500"
            onClick={closeLightbox}
          >
            <FaTimes />
          </button>
          <button
            className="absolute left-6 text-white text-3xl hover:text-pink-500"
            onClick={prevImage}
          >
            <FaChevronLeft />
          </button>
          <img
            src={filteredImages[lightboxIndex].image}
            alt={filteredImages[lightboxIndex].title}
            className="max-h-[80vh] max-w-[90vw] object-contain rounded-lg shadow-lg"
          />
          <button
            className="absolute right-6 text-white text-3xl hover:text-pink-500"
            onClick={nextImage}
          >
            <FaChevronRight />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
