import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Send email using "mailto" (simplest approach) or you can integrate email service later
    const mailtoLink = `mailto:info@ethiopianwomansfederation.org?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setSuccess("Message ready to send. Your email client will open.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="bg-white">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-blue-500 to-purple-400 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Contact Us
          </h1>
          <p className="text-white md:text-lg">
            Reach out for inquiries, collaborations, or to learn more about our programs.
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <motion.div
        className="container mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
          <FaClock className="text-blue-500 text-3xl mb-4 mx-auto" />
          <h4 className="font-semibold text-lg mb-2">Working Hours</h4>
          <p className="text-gray-600 text-sm">Monday – Friday: 8am – 5pm</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
          <FaMapMarkerAlt className="text-blue-500 text-3xl mb-4 mx-auto" />
          <h4 className="font-semibold text-lg mb-2">Address</h4>
          <p className="text-gray-600 text-sm">
            Ethiopian Women's Federation <br /> Piassa, Addis Ababa, Ethiopia
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
          <FaEnvelope className="text-blue-500 text-3xl mb-4 mx-auto" />
          <h4 className="font-semibold text-lg mb-2">Email</h4>
          <p className="text-gray-600 text-sm">info@ethiopianwomansfederation.org</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
          <FaPhoneAlt className="text-blue-500 text-3xl mb-4 mx-auto" />
          <h4 className="font-semibold text-lg mb-2">Phone</h4>
          <p className="text-gray-600 text-sm">(251) 115-573515</p>
        </div>
      </motion.div>

      {/* Contact Form & Map */}
      <div className="container mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.form
          className="bg-blue-50 rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl font-bold text-blue-600 mb-6 text-center">
            Send Us a Message
          </h2>
          {success && (
            <p className="text-green-600 mb-4 text-center font-medium">{success}</p>
          )}
          <div className="grid gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                errors.name ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-300 w-full`}
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-300 w-full`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                errors.subject ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-300 w-full`}
            />
            {errors.subject && <p className="text-red-500 text-sm">{errors.subject}</p>}

            <textarea
              name="message"
              placeholder="Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                errors.message ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-300 resize-none w-full`}
            ></textarea>
            {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="bg-blue-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 hover:bg-blue-700 w-full"
            >
              Send Message
            </motion.button>
          </div>
        </motion.form>

        {/* Google Map */}
        <motion.div
          className="h-96 w-full rounded-2xl overflow-hidden shadow-lg"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <iframe
            title="EWF Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.345238241047!2d38.748333!3d9.028500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85be1c0a1f0f%3A0x5e9e4f43c1565fa3!2sEthiopian%20Women%27s%20Federation!5e0!3m2!1sen!2set!4v1697369000000!5m2!1sen!2set"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
