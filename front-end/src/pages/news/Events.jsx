// src/pages/news/Events.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaCalendar, FaMapMarkerAlt, FaUsers, FaClock, FaRegCalendarPlus, FaVideo } from 'react-icons/fa';

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Women Entrepreneurship Summit 2024",
      description: "Annual gathering of women entrepreneurs, investors, and policymakers to discuss opportunities and challenges",
      date: "2024-04-15",
      time: "9:00 AM - 5:00 PM",
      location: "Sheraton Addis, Addis Ababa",
      type: "Conference",
      attendees: "500+",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Upcoming",
      registration: "Open"
    },
    {
      id: 2,
      title: "Digital Skills Training Workshop",
      description: "Hands-on training session on essential digital skills for women in business",
      date: "2024-04-22",
      time: "10:00 AM - 4:00 PM",
      location: "EWF Training Center, Hawassa",
      type: "Workshop",
      attendees: "50",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Upcoming",
      registration: "Open"
    },
    {
      id: 3,
      title: "Peace Building Forum",
      description: "Community dialogue on women's role in peacebuilding and conflict resolution",
      date: "2024-05-05",
      time: "2:00 PM - 6:00 PM",
      location: "Bahir Dar Convention Center",
      type: "Forum",
      attendees: "200+",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Upcoming",
      registration: "Open"
    },
    {
      id: 4,
      title: "Annual General Meeting",
      description: "Yearly gathering to review achievements and plan for the coming year",
      date: "2024-06-10",
      time: "8:30 AM - 1:00 PM",
      location: "EWF Headquarters, Addis Ababa",
      type: "Meeting",
      attendees: "300+",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Upcoming",
      registration: "Members Only"
    }
  ];

  const pastEvents = [
    {
      id: 5,
      title: "International Women's Day Celebration",
      description: "Community celebration with awards, performances, and networking",
      date: "2024-03-08",
      location: "Mesquel Square, Addis Ababa",
      type: "Celebration",
      attendees: "2,000+",
      image: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Completed"
    },
    {
      id: 6,
      title: "Leadership Training Program",
      description: "Intensive leadership development for women community leaders",
      date: "2024-02-20",
      location: "Dire Dawa Training Center",
      type: "Training",
      attendees: "75",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      status: "Completed"
    }
  ];

  const eventTypes = [
    { name: "All Events", count: 15 },
    { name: "Conferences", count: 3 },
    { name: "Workshops", count: 6 },
    { name: "Training", count: 4 },
    { name: "Forums", count: 2 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-2">
      {/* Hero Section */}
      <section 
        className="bg-gradient-to-r from-green-600 to-teal-700 text-white py-20"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Events</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Join our upcoming events and be part of the women empowerment movement in Ethiopia
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Upcoming Events</h2>
            <div className="flex gap-4">
              <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition duration-300 flex items-center gap-2">
                <FaRegCalendarPlus /> Create Event
              </button>
              <button className="border border-green-500 text-green-500 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition duration-300 flex items-center gap-2">
                <FaVideo /> Virtual Events
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="w-full h-48 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-medium">
                        {event.type}
                      </span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                        {event.registration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">{event.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <FaCalendar className="text-green-500" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaClock className="text-green-500" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt className="text-green-500" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaUsers className="text-green-500" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition duration-300">
                        Register Now
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-300">
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pastEvents.map((event) => (
              <div key={event.id} className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                      {event.type}
                    </span>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs font-medium">
                      Completed
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-gray-800">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{event.date}</span>
                    <span>{event.attendees}</span>
                  </div>
                  <button className="w-full mt-4 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition duration-300">
                    View Photos
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Calendar CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-teal-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Never Miss an Event</h2>
          <p className="text-xl mb-8">
            Subscribe to our event calendar and stay updated with all our activities
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Download Calendar
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105">
              Subscribe to Updates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;