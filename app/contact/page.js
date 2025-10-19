"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We’ll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-16 px-4">
      {/* Banner Section */}
      <div className="text-center mb-12">
   <h1 className="text-white text-3xl font-bold text-center">Contact Us </h1>
        <p className="text-cyan-300 max-w-2xl mx-auto">
          Have a question, need a quote, or want to schedule a service?  
          Our team is here to help you get back on the road safely and quickly.
        </p>
      </div>

      {/* Contact Form & Info Grid */}
      <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl bg-white rounded-2xl shadow-lg p-8">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="4"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* Contact Information */}
        <div className="space-y-6 text-gray-700">
          <div className="flex items-center space-x-3">
            <MapPin className="text-blue-600" />
            <p>123 Auto Street, Springfield, USA</p>
          </div>

          <div className="flex items-center space-x-3">
            <Phone className="text-blue-600" />
            <p>(123) 456-7890</p>
          </div>

          <div className="flex items-center space-x-3">
            <Mail className="text-blue-600" />
            <p>info@mygarage.com</p>
          </div>

          <div className="flex items-center space-x-3">
            <Clock className="text-blue-600" />
            <p>Mon – Sat: 8:00 AM – 6:00 PM</p>
          </div>

       
        </div>
      </div>
    </div>
  );
}
