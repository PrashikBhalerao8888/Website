import React, { useState } from 'react';
import { Clock, Users, Star, Award, Filter, Search, ChevronDown, Play, BookOpen } from 'lucide-react';

const CoursesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Courses' },
    { id: 'ml', name: 'Machine Learning' },
    { id: 'ds', name: 'Data Science' },
    { id: 'dl', name: 'Deep Learning' },
    { id: 'nlp', name: 'Natural Language Processing' },
    { id: 'cv', name: 'Computer Vision' },
    { id: 'ethics', name: 'AI Ethics' }
  ];

  const levels = [
    { id: 'all', name: 'All Levels' },
    { id: 'beginner', name: 'Beginner' },
    { id: 'intermediate', name: 'Intermediate' },
    { id: 'advanced', name: 'Advanced' }
  ];

  const courses = [
    {
      id: 1,
      title: 'Complete Machine Learning Bootcamp',
      instructor: 'Dr. Sarah Chen',
      category: 'ml',
      level: 'beginner',
      rating: 4.9,
      students: 12543,
      duration: '12 weeks',
      price: 199,
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Master machine learning from scratch with hands-on projects and real-world applications.',
      modules: 45,
      certificate: true
    },
    {
      id: 2,
      title: 'Data Science for Business Intelligence',
      instructor: 'Prof. Michael Rodriguez',
      category: 'ds',
      level: 'intermediate',
      rating: 4.8,
      students: 8932,
      duration: '10 weeks',
      price: 249,
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Transform business data into actionable insights using advanced analytics and visualization.',
      modules: 38,
      certificate: true
    },
    {
      id: 3,
      title: 'Deep Learning Neural Networks',
      instructor: 'Dr. Alex Kumar',
      category: 'dl',
      level: 'advanced',
      rating: 4.9,
      students: 6721,
      duration: '16 weeks',
      price: 299,
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Build sophisticated neural networks and understand the mathematics behind deep learning.',
      modules: 52,
      certificate: true
    },
    {
      id: 4,
      title: 'Natural Language Processing Mastery',
      instructor: 'Dr. Emma Thompson',
      category: 'nlp',
      level: 'intermediate',
      rating: 4.7,
      students: 5432,
      duration: '8 weeks',
      price: 179,
      image: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Learn to process and understand human language using cutting-edge NLP techniques.',
      modules: 32,
      certificate: true
    },
    {
      id: 5,
      title: 'Computer Vision Applications',
      instructor: 'Prof. David Park',
      category: 'cv',
      level: 'advanced',
      rating: 4.8,
      students: 4321,
      duration: '14 weeks',
      price: 279,
      image: 'https://images.pexels.com/photos/8386427/pexels-photo-8386427.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Build intelligent systems that can see and interpret visual information.',
      modules: 48,
      certificate: true
    },
    {
      id: 6,
      title: 'AI Ethics and Responsible AI',
      instructor: 'Dr. Lisa Wang',
      category: 'ethics',
      level: 'beginner',
      rating: 4.6,
      students: 3210,
      duration: '6 weeks',
      price: 149,
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Understand the ethical implications of AI and learn to build responsible AI systems.',
      modules: 24,
      certificate: true
    }
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI & Data Science <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Courses</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose from our comprehensive catalog of AI and Data Science courses designed by industry experts
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 pr-10"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id} className="bg-gray-800">
                    {category.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            {/* Level Filter */}
            <div className="relative">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="appearance-none bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400 pr-10"
              >
                {levels.map(level => (
                  <option key={level.id} value={level.id} className="bg-gray-800">
                    {level.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-300">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="group bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
              {/* Course Image */}
              <div className="relative overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    course.level === 'beginner' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                    course.level === 'intermediate' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                    'bg-red-500/20 text-red-300 border border-red-500/30'
                  }`}>
                    {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-sm font-semibold">{course.rating}</span>
                  </div>
                  <span className="text-2xl font-bold text-white">${course.price}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                  {course.description}
                </p>

                <div className="text-sm text-gray-400 mb-4">
                  By {course.instructor}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {course.students.toLocaleString()}
                  </div>
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-1" />
                    {course.modules} modules
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-green-400">
                    <Award className="w-4 h-4 mr-1" />
                    <span className="text-xs">Certificate</span>
                  </div>
                  <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-sm font-semibold">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-white/10 backdrop-blur-md text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20">
            Load More Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;