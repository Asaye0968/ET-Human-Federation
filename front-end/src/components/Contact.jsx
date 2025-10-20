import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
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
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const mailtoLink = `mailto:info@ethiopianwomansfederation.org?subject=Contact%20from%20Homepage&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setSuccess("Message ready to send. Your email client will open.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions or want to collaborate? Reach out quickly using the form or find us on the map.
          </p>
        </motion.div>

        {/* Quick Info Cards */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {[{
            icon: <FaEnvelope className="text-blue-500 text-xl" />,
            text: "info@ethiopianwomansfederation.org"
          },{
            icon: <FaPhoneAlt className="text-blue-500 text-xl" />,
            text: "(251) 115-573515"
          },{
            icon: <FaMapMarkerAlt className="text-blue-500 text-xl" />,
            text: "Piassa, Addis Ababa, Ethiopia"
          }].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
              {item.icon}
              <span className="text-gray-700">{item.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Form & Map Side by Side */}
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Form */}
          <motion.form
            className="flex-1 bg-white p-8 rounded-2xl shadow-md"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
          >
            {success && <p className="text-green-600 mb-4 text-center font-medium">{success}</p>}
            <div className="grid gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-300 w-full ${errors.name ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-300 w-full ${errors.email ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

              <textarea
                name="message"
                placeholder="Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className={`p-3 border rounded-lg focus:ring-2 focus:ring-blue-300 w-full resize-none ${errors.message ? "border-red-500" : "border-gray-300"}`}
              />
              {errors.message && <p className="text-red-500 text-sm">{errors.message}</p>}

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-blue-600 text-white py-3 rounded-lg w-full hover:bg-blue-700 transition"
              >
                Send Message
              </motion.button>
            </div>
          </motion.form>

          {/* Map */}
          <motion.div
            className="flex-1 rounded-2xl overflow-hidden shadow-md h-80 lg:h-auto"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <iframe
              title="EWF Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.345238241047!2d38.748333!3d9.028500!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85be1c0a1f0f%3A0x5e9e4f43c1565fa3!2sEthiopian%20Women%27s%20Federation!5e0!3m2!1sen!2set!4v1697369000000!5m2!1sen!2set"
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
