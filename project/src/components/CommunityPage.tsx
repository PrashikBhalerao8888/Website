import React, { useState } from 'react';
import { MessageCircle, Users, TrendingUp, Award, Calendar, MapPin, Coffee, Code, Heart, Share2, BookOpen, Zap } from 'lucide-react';

const CommunityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('discussions');

  const discussions = [
    {
      id: 1,
      title: 'Best practices for training deep neural networks?',
      author: 'Alex Chen',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      replies: 23,
      likes: 45,
      time: '2 hours ago',
      category: 'Deep Learning',
      tags: ['neural-networks', 'optimization', 'training']
    },
    {
      id: 2,
      title: 'How to handle imbalanced datasets in classification?',
      author: 'Sarah Kumar',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      replies: 18,
      likes: 32,
      time: '4 hours ago',
      category: 'Machine Learning',
      tags: ['classification', 'imbalanced-data', 'preprocessing']
    },
    {
      id: 3,
      title: 'Career transition: From Software Dev to Data Scientist',
      author: 'Mike Rodriguez',
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100',
      replies: 34,
      likes: 67,
      time: '6 hours ago',
      category: 'Career',
      tags: ['career-change', 'data-science', 'advice']
    }
  ];

  const events = [
    {
      id: 1,
      title: 'AI Ethics Workshop',
      date: 'Dec 15, 2024',
      time: '2:00 PM EST',
      type: 'Workshop',
      attendees: 156,
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Machine Learning Paper Reading Group',
      date: 'Dec 18, 2024',
      time: '7:00 PM EST',
      type: 'Study Group',
      attendees: 89,
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Data Science Career Fair',
      date: 'Dec 22, 2024',
      time: '10:00 AM EST',
      type: 'Career Event',
      attendees: 234,
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const members = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      title: 'ML Research Scientist at Google',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      contributions: 145,
      specialties: ['Deep Learning', 'Computer Vision']
    },
    {
      id: 2,
      name: 'Alex Kumar',
      title: 'Data Science Manager at Netflix',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
      contributions: 98,
      specialties: ['NLP', 'Recommendation Systems']
    },
    {
      id: 3,
      name: 'Emma Thompson',
      title: 'AI Ethics Researcher',
      avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=100',
      contributions: 76,
      specialties: ['AI Ethics', 'Fairness in ML']
    }
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            AiThera <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Community</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Connect with fellow AI enthusiasts, share knowledge, and grow together in our vibrant community
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <Users className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">15,420</div>
            <div className="text-gray-400 text-sm">Active Members</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <MessageCircle className="w-8 h-8 text-purple-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">3,247</div>
            <div className="text-gray-400 text-sm">Discussions</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">892</div>
            <div className="text-gray-400 text-sm">Projects Shared</div>
          </div>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center">
            <Award className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <div className="text-2xl font-bold text-white mb-1">156</div>
            <div className="text-gray-400 text-sm">Events Hosted</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => setActiveTab('discussions')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'discussions'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <MessageCircle className="w-5 h-5 inline mr-2" />
            Discussions
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'events'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Calendar className="w-5 h-5 inline mr-2" />
            Events
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'members'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Users className="w-5 h-5 inline mr-2" />
            Members
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'discussions' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {discussions.map(discussion => (
                <div key={discussion.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <img
                      src={discussion.avatar}
                      alt={discussion.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs font-semibold">
                          {discussion.category}
                        </span>
                        <span className="text-gray-400 text-sm">{discussion.time}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2 hover:text-blue-400 cursor-pointer">
                        {discussion.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                        <span>By {discussion.author}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {discussion.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-6 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          {discussion.replies} replies
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {discussion.likes} likes
                        </div>
                        <button className="flex items-center gap-1 hover:text-white transition-colors">
                          <Share2 className="w-4 h-4" />
                          Share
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
                    Start Discussion
                  </button>
                  <button className="w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                    Browse Topics
                  </button>
                  <button className="w-full px-4 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors">
                    Join Study Group
                  </button>
                </div>
              </div>

              {/* Trending Topics */}
              <div className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Trending Topics</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-300">#transformers</span>
                    <span className="text-blue-400 text-sm">145 posts</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-300">#pytorch</span>
                    <span className="text-blue-400 text-sm">98 posts</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-gray-300">#career-advice</span>
                    <span className="text-blue-400 text-sm">76 posts</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map(event => (
              <div key={event.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs font-semibold">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{event.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-300">
                      <Calendar className="w-4 h-4 mr-2" />
                      {event.date}
                    </div>
                    <div className="flex items-center text-gray-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center text-gray-300">
                      <Users className="w-4 h-4 mr-2" />
                      {event.attendees} attendees
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                    Join Event
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'members' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {members.map(member => (
              <div key={member.id} className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-center hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-gray-300 mb-4">{member.title}</p>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                  {member.specialties.map(specialty => (
                    <span key={specialty} className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-center text-gray-400 mb-4">
                  <Zap className="w-4 h-4 mr-1" />
                  <span className="text-sm">{member.contributions} contributions</span>
                </div>
                <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                  Connect
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPage;