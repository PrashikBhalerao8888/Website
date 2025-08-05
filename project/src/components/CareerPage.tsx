import React, { useState } from 'react';
import { Briefcase, TrendingUp, Award, MapPin, Clock, DollarSign, Building, Users, Star, ChevronRight, Search, Filter } from 'lucide-react';

const CareerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchTerm, setSearchTerm] = useState('');

  const jobs = [
    {
      id: 1,
      title: 'Senior Data Scientist',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120K - $160K',
      posted: '2 days ago',
      description: 'Join our AI team to build next-generation machine learning models.',
      requirements: ['Python', 'Machine Learning', 'Deep Learning', 'SQL'],
      logo: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      title: 'Machine Learning Engineer',
      company: 'DataFlow Solutions',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100K - $140K',
      posted: '1 week ago',
      description: 'Build scalable ML infrastructure and deploy models in production.',
      requirements: ['Python', 'MLOps', 'Docker', 'Kubernetes', 'AWS'],
      logo: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 3,
      title: 'AI Research Scientist',
      company: 'Innovation Labs',
      location: 'Boston, MA',
      type: 'Full-time',
      salary: '$140K - $180K',
      posted: '3 days ago',
      description: 'Conduct cutting-edge research in natural language processing.',
      requirements: ['PhD in CS/ML', 'NLP', 'Transformers', 'PyTorch', 'Research'],
      logo: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  const resources = [
    {
      id: 1,
      title: 'AI Career Roadmap 2024',
      type: 'Guide',
      description: 'Complete guide to building a successful career in AI and Data Science.',
      author: 'Dr. Sarah Chen',
      readTime: '15 min read',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Resume Template for Data Scientists',
      type: 'Template',
      description: 'Professional resume template specifically designed for data science roles.',
      author: 'Career Team',
      readTime: 'Download',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Interview Prep: ML System Design',
      type: 'Course',
      description: 'Master machine learning system design interviews with real examples.',
      author: 'Prof. Michael Rodriguez',
      readTime: '4 hours',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const companies = [
    {
      id: 1,
      name: 'Google',
      openings: 45,
      avgSalary: '$165K',
      rating: 4.4,
      logo: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 2,
      name: 'Microsoft',
      openings: 32,
      avgSalary: '$155K',
      rating: 4.3,
      logo: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 3,
      name: 'Meta',
      openings: 28,
      avgSalary: '$170K',
      rating: 4.1,
      logo: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      id: 4,
      name: 'Netflix',
      openings: 18,
      avgSalary: '$180K',
      rating: 4.5,
      logo: 'https://images.pexels.com/photos/8386422/pexels-photo-8386422.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AI Career <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Hub</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Launch your AI career with curated job opportunities, expert guidance, and industry connections
          </p>
        </div>

        {/* Career Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <Briefcase className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">2,847</div>
            <div className="text-gray-400 text-sm">Active Jobs</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">$135K</div>
            <div className="text-gray-400 text-sm">Avg Salary</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <Building className="w-8 h-8 text-purple-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">487</div>
            <div className="text-gray-400 text-sm">Companies</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <Award className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">94%</div>
            <div className="text-gray-400 text-sm">Placement Rate</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'jobs'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Briefcase className="w-5 h-5 inline mr-2" />
            Job Listings
          </button>
          <button
            onClick={() => setActiveTab('resources')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'resources'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Award className="w-5 h-5 inline mr-2" />
            Career Resources
          </button>
          <button
            onClick={() => setActiveTab('companies')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'companies'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Building className="w-5 h-5 inline mr-2" />
            Top Companies
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'jobs' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {/* Search and Filters */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search jobs, companies, skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                    />
                  </div>
                  <button className="px-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-colors flex items-center">
                    <Filter className="w-5 h-5 mr-2" />
                    Filters
                  </button>
                </div>
              </div>

              {/* Job Listings */}
              {jobs.map(job => (
                <div key={job.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-white hover:text-blue-400 cursor-pointer">
                            {job.title}
                          </h3>
                          <p className="text-gray-300">{job.company}</p>
                        </div>
                        <span className="px-3 py-1 bg-green-600/20 text-green-300 rounded-full text-sm font-semibold">
                          {job.type}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {job.salary}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.posted}
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-4">{job.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {job.requirements.map(req => (
                          <span key={req} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-sm">
                            {req}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <button className="text-blue-400 hover:text-blue-300 transition-colors">
                          Save Job
                        </button>
                        <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center">
                          Apply Now
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                    Upload Resume
                  </button>
                  <button className="w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                    Create Job Alert
                  </button>
                  <button className="w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                    Career Assessment
                  </button>
                </div>
              </div>

              {/* Job Insights */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Job Market Insights</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Python</span>
                      <span className="text-blue-400">85%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">Machine Learning</span>
                      <span className="text-purple-400">78%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full" style={{ width: '78%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">SQL</span>
                      <span className="text-green-400">72%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map(resource => (
              <div key={resource.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
                <img
                  src={resource.image}
                  alt={resource.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs font-semibold">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{resource.title}</h3>
                  <p className="text-gray-300 mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <span>By {resource.author}</span>
                    <span>{resource.readTime}</span>
                  </div>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                    Access Resource
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'companies' && (
          <div className="grid md:grid-cols-2 gap-8">
            {companies.map(company => (
              <div key={company.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-white">{company.name}</h3>
                    <div className="flex items-center text-yellow-400">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      <span className="text-sm">{company.rating}</span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{company.openings}</div>
                    <div className="text-gray-400 text-sm">Open Roles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{company.avgSalary}</div>
                    <div className="text-gray-400 text-sm">Avg Salary</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{company.rating}</div>
                    <div className="text-gray-400 text-sm">Rating</div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                    View Jobs
                  </button>
                  <button className="flex-1 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                    Follow
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPage;