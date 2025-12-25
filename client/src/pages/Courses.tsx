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
    <div className="min-h-screen bg-white">
      <Navigation onApplyClick={() => setShowEnquiry(true)} />

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-5xl font-bold mb-4">All Courses</h1>
          <p className="text-xl text-blue-50">Explore 200+ programs from top colleges worldwide</p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <Filter size={24} className="text-gray-600" />
          <span className="font-semibold text-lg text-gray-900">Filter by College:</span>
        </div>
        
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setSelectedCollege(null)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all text-base ${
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
              className={`px-6 py-3 rounded-lg font-semibold transition-all text-base ${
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
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="text-base text-gray-600 mb-8">
          Showing {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <div className={`bg-gradient-to-br ${course.color} p-12 text-center text-7xl h-48 flex items-center justify-center`}>
                {course.image}
              </div>

              {/* Course Info */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.name}</h3>
                <p className="text-gray-600 font-semibold mb-4">{course.college}</p>
                
                <p className="text-gray-600 text-sm mb-6">
                  {course.description}
                </p>

                {/* Stats */}
                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock size={18} className="text-blue-600" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Users size={18} className="text-blue-600" />
                    <span>{course.students} Students Enrolled</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Star size={18} className="text-yellow-500 fill-yellow-500" />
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
            className="text-center py-16"
          >
            <p className="text-gray-600 text-xl">No courses found for this filter. Try another college!</p>
          </motion.div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 lg:p-20 text-white text-center">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Not sure which course is right for you?</h2>
            <p className="text-xl opacity-90 mb-10">Our counselors will help you find the perfect program based on your interests and goals.</p>
            <Button 
              onClick={() => setShowEnquiry(true)}
              className="bg-white text-blue-600 px-10 py-4 text-lg font-semibold rounded-xl hover:bg-gray-100 transition-all"
              data-testid="button-get-guidance"
            >
              Get Free Guidance
            </Button>
          </div>
        </div>
      </div>

      {/* Enquiry Form Modal */}
      {showEnquiry && (
        <EnquiryForm onClose={() => setShowEnquiry(false)} />
      )}
    </div>
  );
}
