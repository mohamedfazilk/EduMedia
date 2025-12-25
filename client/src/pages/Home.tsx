import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Star, Play } from "lucide-react";
import { motion } from "framer-motion";
import { COLLEGES, COURSES, ACHIEVEMENTS, HERO_BG } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function Home() {
  const [showEnquiry, setShowEnquiry] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Hero Section with Background Image */}
      <div className="relative overflow-hidden pt-0 pb-20 h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/75 via-slate-900/65 to-slate-900/75 z-1" />
        
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-white">
              Your Path to <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Top Universities</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto mb-10">
              Connect with 50+ leading colleges, explore 200+ courses, and start your journey with expert guidance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setShowEnquiry(true)}
                className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 text-lg font-semibold rounded-xl hover:shadow-xl transition-all"
                data-testid="button-apply-now"
              >
                Apply Now <ArrowRight size={20} className="ml-2" />
              </Button>
              <Link href="/courses">
                <a className="flex items-center justify-center px-8 py-4 border-2 border-gray-300 rounded-xl font-semibold hover:border-teal-400 hover:text-teal-400 transition-all text-lg text-white bg-white/10 backdrop-blur-sm"
                   data-testid="link-explore-courses">
                  Explore Courses
                </a>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Achievements Section */}
      <div className="bg-white max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ACHIEVEMENTS.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-8 text-center border border-slate-200 hover:shadow-lg transition-all"
              data-testid={`achievement-${idx}`}
            >
              <div className="text-5xl mb-4">{achievement.icon}</div>
              <div className="text-3xl lg:text-4xl font-bold text-slate-900">{achievement.number}</div>
              <div className="text-sm lg:text-base text-slate-600 mt-2">{achievement.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Showcase Section */}
      <div style={{ backgroundColor: "#E3E3E3" }} className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">Why Students Choose EduConnect</h2>
            <p className="text-lg text-slate-700 mb-12">Watch real success stories from our students</p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                title: "Student Success Story - Admission to MIT",
                description: "Watch how Rahul secured admission to MIT through our platform",
                duration: "3:45"
              },
              {
                title: "Campus Tour - Stanford University",
                description: "Explore Stanford's beautiful campus and facilities",
                duration: "5:20"
              }
            ].map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-200 group cursor-pointer"
                data-testid={`video-card-${idx}`}
              >
                <div className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group-hover:from-slate-700 group-hover:to-slate-800 transition-all">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="relative"
                  >
                    <div className="bg-teal-500 rounded-full p-6 group-hover:bg-teal-600 transition-all">
                      <Play size={40} className="text-white fill-white" />
                    </div>
                  </motion.div>
                  <span className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-slate-900">
                    {video.duration}
                  </span>
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{video.title}</h3>
                  <p className="text-slate-600 mb-4">{video.description}</p>
                  <button className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                    Watch Video <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Colleges Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">Top Colleges</h2>
          <p className="text-lg text-slate-600 mb-12">Partner with India's leading educational institutions</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {COLLEGES.map((college, idx) => (
            <motion.div
              key={college.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all transform hover:scale-105 group cursor-pointer border border-slate-200"
              data-testid={`college-card-${college.id}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={college.image} 
                  alt={college.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              </div>
              
              <div className="p-8">
                <h3 className="text-3xl font-bold text-slate-900 mb-2">{college.name}</h3>
                <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                  <div className="text-sm text-slate-600">
                    <div className="font-semibold text-slate-900">Ranking: {college.ranking}</div>
                    <div>{college.students} Students</div>
                  </div>
                  <ArrowRight size={28} className="text-teal-600" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Company Overview Video Section */}
      <div style={{ backgroundColor: "#E3E3E3" }} className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-96 lg:h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center group cursor-pointer hover:from-slate-700 hover:to-slate-800 transition-all">
                <motion.div whileHover={{ scale: 1.2 }} className="relative">
                  <div className="bg-teal-500 rounded-full p-8 group-hover:bg-teal-600 transition-all">
                    <Play size={48} className="text-white fill-white" />
                  </div>
                </motion.div>
              </div>
              
              <div className="p-12 flex flex-col justify-center">
                <h2 className="text-4xl font-bold text-slate-900 mb-4">About EduConnect</h2>
                <p className="text-lg text-slate-700 mb-4">
                  We're on a mission to connect deserving students with top-tier educational institutions around the world.
                </p>
                <p className="text-lg text-slate-700 mb-8">
                  With over 15,000 students successfully onboarded and a 92% admission success rate, we're transforming the way students access quality education.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Expert guidance from education counselors",
                    "Partnership with 50+ leading universities",
                    "Transparent and simple application process",
                    "24/7 support for all your queries"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-700">
                      <CheckCircle size={20} className="text-teal-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 text-lg">
                  Watch Our Story <ArrowRight size={20} className="ml-2" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Courses Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-slate-900">Featured Courses</h2>
          <p className="text-lg text-slate-600 mb-12">Popular programs trending with students right now</p>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COURSES.slice(0, 3).map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all group"
              data-testid={`course-card-${course.id}`}
            >
              <div className={`bg-gradient-to-br ${course.color} p-12 text-center text-7xl h-48 flex items-center justify-center`}>
                {course.image}
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{course.name}</h3>
                <p className="text-slate-600 font-semibold mb-4">{course.college}</p>
                
                <p className="text-slate-600 text-sm mb-6">{course.description}</p>

                <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <span>⏱️ {course.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <span>👥 {course.students} Students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star size={18} className="text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-slate-900">{course.rating}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowEnquiry(true)}
                  className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all group-hover:translate-y-[-2px] flex items-center justify-center gap-2"
                  data-testid={`button-apply-course-${course.id}`}
                >
                  Apply Now <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/courses">
            <a className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700 text-lg"
               data-testid="link-view-all-courses">
              View All Courses <ArrowRight size={20} className="ml-2" />
            </a>
          </Link>
        </div>
      </div>

      {/* Trust Section */}
      <div style={{ backgroundColor: "#E3E3E3" }} className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl lg:text-5xl font-bold mb-12 text-slate-900 text-center">Why Students Trust Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
                className="bg-white rounded-xl p-8 text-center border border-slate-200 hover:shadow-lg transition-all"
                data-testid={`trust-item-${idx}`}
              >
                <CheckCircle className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="font-bold text-xl text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-12 lg:p-20 text-white text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl opacity-90 mb-10">Join 15,000+ students who found their perfect college through us.</p>
          <Button 
            onClick={() => setShowEnquiry(true)}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-10 py-4 text-lg font-semibold rounded-xl hover:shadow-xl transition-all"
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
