import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { COLLEGES, COURSES, ACHIEVEMENTS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function Home() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5" />
        
        <div className="relative pt-12 pb-16 px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              Your Path to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Top Universities</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Connect with 50+ leading colleges, explore 200+ courses, and start your journey with expert guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setShowEnquiry(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-6 text-base font-semibold rounded-xl hover:shadow-lg transition-all"
                data-testid="button-apply-now"
              >
                Apply Now <ArrowRight size={20} className="ml-2" />
              </Button>
              <Link href="/courses">
                <a className="flex items-center justify-center px-8 py-6 border-2 border-gray-300 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
                   data-testid="link-explore-courses">
                  Explore Courses
                </a>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 py-12 max-w-4xl mx-auto">
        {ACHIEVEMENTS.map((achievement, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-200 hover:shadow-md transition-all"
            data-testid={`achievement-${idx}`}
          >
            <div className="text-3xl mb-2">{achievement.icon}</div>
            <div className="text-2xl font-bold text-gray-900">{achievement.number}</div>
            <div className="text-sm text-gray-600">{achievement.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Top Colleges Section */}
      <div className="px-6 py-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-gray-900">Top Colleges</h2>
        <p className="text-gray-600 mb-8">Partner with India's leading educational institutions</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {COLLEGES.map((college, idx) => (
            <motion.div
              key={college.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:scale-105 group cursor-pointer"
              data-testid={`college-card-${college.id}`}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={college.image} 
                  alt={college.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <div className="p-6 relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{college.name}</h3>
                <div className="flex justify-between items-end">
                  <div className="text-sm text-gray-600">
                    <div className="mb-1">Ranking: {college.ranking}</div>
                    <div>{college.students} Students</div>
                  </div>
                  <ArrowRight size={24} className="text-blue-600" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured Courses Section */}
      <div className="px-6 py-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-gray-900">Featured Courses</h2>
        <p className="text-gray-600 mb-8">Popular programs trending with students right now</p>
        
        <div className="grid grid-cols-1 gap-6">
          {COURSES.slice(0, 3).map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-all group cursor-pointer"
              data-testid={`course-card-${course.id}`}
            >
              <div className="flex items-start gap-4">
                <div className={`text-4xl bg-gradient-to-br ${course.color} bg-clip-text text-transparent`}>
                  {course.image}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{course.name}</h3>
                      <p className="text-sm text-gray-600">{course.college}</p>
                    </div>
                    <div className="text-lg font-bold text-yellow-500">★ {course.rating}</div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                  <div className="flex gap-4 text-sm text-gray-600 mb-4">
                    <span>⏱️ {course.duration}</span>
                    <span>👥 {course.students} Students</span>
                  </div>
                  <button 
                    onClick={() => setShowEnquiry(true)}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors group-hover:translate-x-1 transform duration-300"
                    data-testid={`button-apply-course-${course.id}`}
                  >
                    Apply Now <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/courses">
            <a className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 text-lg"
               data-testid="link-view-all-courses">
              View All Courses <ArrowRight size={20} className="ml-2" />
            </a>
          </Link>
        </div>
      </div>

      {/* Trust Section */}
      <div className="px-6 py-12 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-gray-900 text-center">Why Students Trust Us</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: "Simple Process", desc: "Quick enquiry form, instant updates" },
            { title: "Expert Support", desc: "Dedicated counselors for guidance" },
            { title: "Best Results", desc: "92% admission success rate" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl p-6 text-center border border-gray-200"
              data-testid={`trust-item-${idx}`}
            >
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-6 py-16 max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg opacity-90 mb-8">Join 15,000+ students who found their perfect college through us.</p>
          <Button 
            onClick={() => setShowEnquiry(true)}
            className="bg-white text-blue-600 px-8 py-6 text-base font-semibold rounded-xl hover:bg-gray-100 transition-all"
            data-testid="button-cta-apply"
          >
            Submit Enquiry <ArrowRight size={20} className="ml-2" />
          </Button>
        </div>
      </div>

      {/* Enquiry Form Modal */}
      {showEnquiry && (
        <EnquiryForm onClose={() => setShowEnquiry(false)} />
      )}
    </div>
  );
}
