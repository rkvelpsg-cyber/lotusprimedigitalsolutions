"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const adminWhatsAppNumber = "919363070456";
    const whatsappMessage = [
      "New Contact Form Submission",
      "",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || "Not provided"}`,
      `Company: ${formData.company || "Not provided"}`,
      `Service: ${formData.service || "Not selected"}`,
      `Message: ${formData.message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${adminWhatsAppNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    alert("Your message is ready to send via WhatsApp.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-36">
      {/* Hero Section */}
      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1683701251422-912fe98f2b5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Modern Workspace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B3C5D]/90 to-[#1ABC9C]/85"></div>
        </div>
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl mb-6">Get in Touch</h1>
            <p className="text-lg text-white/90">
              Have a project in mind? Let's discuss how we can help you achieve
              your digital goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl text-[#0B3C5D] mb-6">
                  Contact Information
                </h2>
                <p className="text-gray-600 mb-8">
                  Reach out to us through any of these channels. We're here to
                  help!
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#0B3C5D] to-[#1ABC9C] rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0B3C5D] mb-1">Address</h3>
                    <p className="text-gray-600 text-sm">
                      SSK Residency, Vinayaka Layout, 1st Cross,
                      <br />
                      Food Corporation of India Main Road,
                      <br />
                      Whitefield-Kadugodi, Bangalore – 560067
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#0B3C5D] to-[#1ABC9C] rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0B3C5D] mb-1">Phone</h3>
                    <a
                      href="tel:+919363070456"
                      className="text-gray-600 hover:text-[#1ABC9C] transition-colors"
                    >
                      +91-9363070456
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#0B3C5D] to-[#1ABC9C] rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#0B3C5D] mb-1">Email</h3>
                    <a
                      href="mailto:info@lotusprimedigitalsolutions.com"
                      className="text-gray-600 hover:text-[#1ABC9C] transition-colors"
                    >
                      info@lotusprimedigitalsolutions.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="text-[#0B3C5D] mb-3">Business Hours</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-gray-50 rounded-3xl p-8 md:p-10">
                <h2 className="text-2xl text-[#0B3C5D] mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#0B3C5D] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-[#0B3C5D] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#0B3C5D] mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label className="block text-[#0B3C5D] mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#0B3C5D] mb-2">
                      Service Interested In
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors"
                    >
                      <option value="">Select a service</option>
                      <option value="website">Website Development</option>
                      <option value="ai">AI Solutions</option>
                      <option value="Lotus Fashion AI">Lotus Fashion AI</option>
                      <option value="mobile">Mobile App Development</option>
                      <option value="automation">Office Automation</option>
                      <option value="marketing">Digital Marketing</option>
                      <option value="social">Social Media Management</option>
                      <option value="cloud">Cloud Solutions</option>
                      <option value="crm">CRM Solutions</option>
                      <option value="ecommerce">E-Commerce Development</option>
                      <option value="transformation">
                        Digital Transformation
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#0B3C5D] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#1ABC9C] transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#0B3C5D] to-[#1ABC9C] text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>Send Message</span>
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-xl h-96 bg-gray-300 flex items-center justify-center"
          >
            <div className="text-center text-gray-600">
              <MapPin className="w-16 h-16 mx-auto mb-4" />
              <p>Interactive Map Placeholder</p>
              <p className="text-sm mt-2">
                Whitefield-Kadugodi, Bangalore – 560067
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-[#0B3C5D] mb-4">
              Why Work With Lotus Prime Digital Solutions?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are a trusted digital transformation partner for businesses
              across Bangalore and India. When you contact us, you are
              connecting with a team of experienced professionals dedicated to
              understanding your goals and delivering technology solutions that
              produce real, measurable results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Free Consultation",
                description:
                  "Every engagement starts with a no-obligation consultation where we listen to your requirements, assess your challenges, and outline a customized solution strategy — at zero cost to you.",
              },
              {
                title: "Transparent Process",
                description:
                  "We believe in full transparency. You receive regular project updates, access to development progress, and detailed reporting throughout the engagement so you are always in control.",
              },
              {
                title: "End-to-End Delivery",
                description:
                  "From strategy and design to development, deployment, training, and ongoing support — we are your single point of contact for all your digital technology needs.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8"
              >
                <h3 className="text-xl text-[#0B3C5D] mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl text-[#0B3C5D] mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  q: "What services does Lotus Prime Digital Solutions offer?",
                  a: "We offer a comprehensive range of digital services including Website Development, AI Solutions, Mobile App Development, Office Automation, Digital Marketing, Social Media Management, Cloud Solutions, CRM Solutions, E-Commerce Development, and End-to-End Digital Transformation. We serve businesses of all sizes across Bangalore, India, and internationally.",
                },
                {
                  q: "How long does a typical project take?",
                  a: "Project timelines vary by scope and complexity. A standard business website typically takes 3–6 weeks. Mobile applications take 8–16 weeks. CRM implementation projects typically take 4–10 weeks. AI and automation projects are assessed individually. We provide a detailed project timeline during your initial consultation.",
                },
                {
                  q: "Do you provide post-launch support and maintenance?",
                  a: "Yes. We offer flexible support and maintenance packages for all our solutions. Our support services include bug fixes, feature updates, performance monitoring, security patches, and technical assistance. We provide 24/7 support for critical systems and business hours support for standard projects.",
                },
                {
                  q: "Can you work with our existing technology systems?",
                  a: "Absolutely. Our integration experts have experience connecting with all major business platforms — including Tally, SAP, Salesforce, Microsoft 365, QuickBooks, Shopify, WooCommerce, and hundreds of other tools via APIs. We assess your existing technology stack and design solutions that complement and enhance what you already have.",
                },
                {
                  q: "What industries do you specialize in?",
                  a: "We have delivered projects across manufacturing, healthcare, education, retail, e-commerce, real estate, hospitality, logistics, financial services, and professional services. Our industry experience allows us to bring both technical expertise and domain knowledge to every project.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
                >
                  <h3 className="text-lg text-[#0B3C5D] mb-3">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
