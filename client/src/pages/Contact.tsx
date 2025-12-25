import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function Contact() {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-slate-200">Have questions? Our team is here to help</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Contact Info Cards */}
          {[
            {
              icon: <Phone size={32} />,
              title: "Call Us",
              details: "+91 9876543210",
              subtitle: "Monday - Friday, 9AM - 6PM"
            },
            {
              icon: <Mail size={32} />,
              title: "Email Us",
              details: "support@educonnect.com",
              subtitle: "We'll reply within 24 hours"
            },
            {
              icon: <MapPin size={32} />,
              title: "Visit Us",
              details: "Mumbai, India",
              subtitle: "Educational Hub Center"
            }
          ].map((contact, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 text-center border border-slate-200 hover:shadow-lg transition-all"
              data-testid={`contact-card-${idx}`}
            >
              <div className="text-teal-600 mb-4 flex justify-center">{contact.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{contact.title}</h3>
              <p className="text-lg font-semibold text-slate-700 mb-1">{contact.details}</p>
              <p className="text-slate-600">{contact.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-12 border border-slate-200 shadow-lg"
          data-testid="contact-form-section"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Send us a Message</h2>
          
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle size={64} className="text-teal-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-slate-600">Thank you for reaching out. We'll get back to you soon.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 transition-all text-base"
                    data-testid="input-contact-name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-3">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 transition-all text-base"
                    data-testid="input-contact-email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-900 mb-3">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  rows={6}
                  required
                  className="w-full px-6 py-3 rounded-lg border border-slate-300 focus:border-teal-600 focus:ring-2 focus:ring-teal-100 transition-all resize-none text-base"
                  data-testid="textarea-contact-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 text-lg"
                data-testid="button-send-message"
              >
                Send Message <Send size={20} />
              </Button>
            </form>
          )}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-12 lg:p-20 text-white text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Apply?</h2>
          <p className="text-xl opacity-90 mb-10">Submit your enquiry now and let our counselors guide you to your dream college.</p>
          <Button 
            onClick={() => setShowEnquiry(true)}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-10 py-4 text-lg font-semibold rounded-xl hover:shadow-xl transition-all"
            data-testid="button-contact-apply"
          >
            Start Your Journey
          </Button>
        </motion.div>
      </div>

      {/* Enquiry Form Modal */}
      {showEnquiry && (
        <EnquiryForm onClose={() => setShowEnquiry(false)} />
      )}
    </div>
  );
}
