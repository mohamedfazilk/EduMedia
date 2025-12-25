import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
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

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Get in Touch</h1>
          <p className="text-blue-50">Have questions? Our team is here to help</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          {[
            {
              icon: <Phone size={24} />,
              title: "Call Us",
              details: "+91 9876543210",
              subtitle: "Monday - Friday, 9AM - 6PM"
            },
            {
              icon: <Mail size={24} />,
              title: "Email Us",
              details: "support@educonnect.com",
              subtitle: "We'll reply within 24 hours"
            },
            {
              icon: <MapPin size={24} />,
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
              className="bg-white rounded-2xl p-8 text-center border border-gray-200 hover:shadow-lg transition-all"
              data-testid={`contact-card-${idx}`}
            >
              <div className="text-blue-600 mb-4 flex justify-center">{contact.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{contact.title}</h3>
              <p className="text-lg font-semibold text-gray-700 mb-1">{contact.details}</p>
              <p className="text-sm text-gray-600">{contact.subtitle}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-lg"
          data-testid="contact-form-section"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a Message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                  data-testid="input-contact-name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                  data-testid="input-contact-email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help..."
                rows={5}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                data-testid="textarea-contact-message"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              data-testid="button-send-message"
            >
              Send Message <Send size={18} />
            </Button>
          </form>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to Apply?</h2>
          <p className="text-lg opacity-90 mb-8">Submit your enquiry now and let our counselors guide you to your dream college.</p>
          <Button 
            onClick={() => setShowEnquiry(true)}
            className="bg-white text-blue-600 px-8 py-6 text-base font-semibold rounded-xl hover:bg-gray-100 transition-all"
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
