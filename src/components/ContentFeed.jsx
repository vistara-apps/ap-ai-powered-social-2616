import React, { useState, useEffect } from 'react'
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, TrendingUp, Filter } from 'lucide-react'

const ContentFeed = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Alex Chen",
      handle: "@alexchen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      content: "Just discovered an amazing AI tool for content curation. The machine learning algorithms are getting incredibly sophisticated at understanding context and user preferences. #AI #MachineLearning",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
      timestamp: "2 hours ago",
      likes: 124,
      comments: 18,
      shares: 7,
      category: "Technology",
      engagement: 92
    },
    {
      id: 2,
      author: "Sarah Martinez",
      handle: "@sarahm",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      content: "Climate data shows promising trends in renewable energy adoption. Solar and wind power are finally becoming cost-competitive with fossil fuels across most markets.",
      timestamp: "4 hours ago",
      likes: 89,
      comments: 12,
      shares: 15,
      category: "Environment",
      engagement: 87
    },
    {
      id: 3,
      author: "Tech Innovations",
      handle: "@techinnovations",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
      content: "Breaking: New quantum computing breakthrough achieves 99% fidelity in quantum gates. This could accelerate quantum supremacy timeline significantly.",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=500&h=300&fit=crop",
      timestamp: "6 hours ago",
      likes: 234,
      comments: 45,
      shares: 32,
      category: "Science",
      engagement: 95
    }
  ])

  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('recent')

  const categories = ['all', 'Technology', 'Science', 'Environment', 'Business']

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ))
  }

  const filteredPosts = posts.filter(post => 
    filter === 'all' || post.category === filter
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Content Feed</h1>
          <p className="text-blue-200">Discover and curate the best content from your network</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-blue-200" />
            <span className="text-blue-200 text-sm">Filter by:</span>
          </div>
          
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 text-blue-200 hover:bg-white/20'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {filteredPosts.map(post => (
              <div key={post.id} className="glass-card p-6 hover:scale-[1.02] transition-transform duration-200">
                {/* Post Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={post.avatar} 
                      alt={post.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-white font-semibold">{post.author}</p>
                      <p className="text-blue-200 text-sm">{post.handle} • {post.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.category === 'Technology' ? 'bg-blue-500/20 text-blue-300' :
                      post.category === 'Science' ? 'bg-purple-500/20 text-purple-300' :
                      post.category === 'Environment' ? 'bg-green-500/20 text-green-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {post.category}
                    </span>
                    <button className="text-blue-200 hover:text-white">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-white mb-4 leading-relaxed">{post.content}</p>

                {/* Post Image */}
                {post.image && (
                  <img 
                    src={post.image} 
                    alt="Post content"
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}

                {/* Engagement Metrics */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button 
                      onClick={() => handleLike(post.id)}
                      className="flex items-center space-x-2 text-blue-200 hover:text-red-400 transition-colors"
                    >
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-blue-200 hover:text-blue-400 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{post.comments}</span>
                    </button>
                    <button className="flex items-center space-x-2 text-blue-200 hover:text-green-400 transition-colors">
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm">{post.shares}</span>
                    </button>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-semibold">{post.engagement}% engagement</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Trending Topics</h3>
              <div className="space-y-3">
                {['#ArtificialIntelligence', '#ClimateChange', '#QuantumComputing', '#RemoteWork', '#Sustainability'].map((topic, index) => (
                  <div key={topic} className="flex items-center justify-between">
                    <span className="text-blue-300 hover:text-white cursor-pointer">{topic}</span>
                    <span className="text-blue-200 text-sm">{Math.floor(Math.random() * 1000) + 100}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Content */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">AI Recommendations</h3>
              <div className="space-y-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">Machine Learning in Healthcare</p>
                  <p className="text-blue-200 text-xs">87% match with your interests</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">Sustainable Tech Innovations</p>
                  <p className="text-blue-200 text-xs">92% match with your interests</p>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <p className="text-white text-sm font-medium">Future of Space Exploration</p>
                  <p className="text-blue-200 text-xs">78% match with your interests</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContentFeed