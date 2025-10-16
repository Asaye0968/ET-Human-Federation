import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from "axios";
import hero1 from "../assets/women.jpg";

const NewsEventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get("https://backend/events"); 
        setEvents(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <section className="min-h-screen">
      {/* Hero Banner */}
      <div
        className="relative h-96 bg-cover bg-center"
        style={{ backgroundImage: `url(${hero1})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            News & Events
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-2xl">
            Stay updated with our latest initiatives and community programs.
          </p>
        </div>
      </div>

      {/* Event Cards Grid */}
      <div className="container mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
        {loading ? (
          <p className="text-center col-span-full text-gray-500">Loading events...</p>
        ) : events.length === 0 ? (
          <p className="text-center col-span-full text-gray-500">No events found.</p>
        ) : (
          events.map((event, index) => (
            <motion.div
              key={event.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="relative h-60">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-25 flex items-end p-4">
                  <span className="text-white font-semibold text-sm md:text-base">
                    {new Date(event.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col h-full">
                <h2 className="text-xl md:text-2xl font-bold text-emerald-700 mb-2">
                  {event.title}
                </h2>
                <p className="text-gray-700 mb-4 flex-grow">{event.description}</p>
                <Link
                  to={`/events/${event.id}`}
                  className="mt-auto inline-block text-white bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-full font-semibold transition-all duration-300 text-center"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};

export default NewsEventsPage;
