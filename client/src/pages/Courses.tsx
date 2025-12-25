import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Clock, Users, ArrowRight, Filter } from "lucide-react";
import { COURSES } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import EnquiryForm from "@/components/EnquiryForm";

export default function Courses() {
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<string | null>(null);

  const colleges = ["MIT", "Stanford", "Harvard", "Berkeley"];
  const filteredCourses = selectedCollege 
    ? COURSES.filter(course => course.college === selectedCollege)
    : COURSES;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">All Courses</h1>
          <p className="text-blue-50">Explore 200+ programs from top colleges worldwide</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Filter size={20} className="text-gray-600" />
          <span className="font-semibold text-gray-900">Filter by College:</span>
        </div>
        
        <div className="flex flex-wrap gap-3 mb-8">
          <button
            onClick={() => setSelectedCollege(null)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              selectedCollege === null
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600"
            }`}
            data-testid="filter-all-colleges"
          >
            All Colleges
          </button>
          {colleges.map(college => (
            <button
              key={college}
              onClick={() => setSelectedCollege(college)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCollege === college
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600"
              }`}
              data-testid={`filter-college-${college}`}
            >
              {college}
            </button>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div className="text-sm text-gray-600 mb-6">
          Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCourses.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all group"
              data-testid={`course-card-full-${course.id}`}
            >
              {/* Course Image/Header */}
              <div className={`bg-gradient-to-br ${course.color} p-8 text-center text-6xl`}>
                {course.image}
              </div>

              {/* Course Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{course.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{course.college}</p>
                
                <p className="text-gray-700 text-sm mb-5 line-clamp-2">
                  {course.description}
                </p>

                {/* Stats */}
                <div className="space-y-3 mb-5 pb-5 border-b border-gray-200">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock size={16} className="text-blue-600" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Users size={16} className="text-blue-600" />
                    <span>{course.students} Students Enrolled</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-gray-900">{course.rating}</span>
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => setShowEnquiry(true)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all group-hover:translate-y-[-2px] flex items-center justify-center gap-2"
                  data-testid={`button-apply-course-full-${course.id}`}
                >
                  Apply Now <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-gray-600 text-lg">No courses found for this filter. Try another college!</p>
          </motion.div>
        )}
      </div>

      {/* CTA Section */}
      <div className="px-6 py-12 max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Not sure which course is right for you?</h2>
          <p className="text-lg opacity-90 mb-8">Our counselors will help you find the perfect program based on your interests and goals.</p>
          <Button 
            onClick={() => setShowEnquiry(true)}
            className="bg-white text-blue-600 px-8 py-6 text-base font-semibold rounded-xl hover:bg-gray-100 transition-all"
            data-testid="button-get-guidance"
          >
            Get Free Guidance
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
