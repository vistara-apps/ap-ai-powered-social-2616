import React from 'react'
import { Star, Eye, Heart, MessageCircle } from 'lucide-react'

const TopContent = () => {
  const topPosts = [
    {
      id: 1,
      title: "AI Revolution in Healthcare",
      author: "Dr. Sarah Chen",
      views: 15420,
      likes: 1243,
      comments: 89,
      score: 95
    },
    {
      id: 2,
      title: "Sustainable Energy Solutions",
      author: "Green Tech Labs",
      views: 12380,
      likes: 987,
      comments: 67,
      score: 92
    },
    {
      id: 3,
      title: "Future of Remote Work",
      author: "Tech Insights",
      views: 9870,
      likes: 756,
      comments: 45,
      score: 88
    },
    {
      id: 4,
      title: "Quantum Computing Breakthrough",
      author: "Science Today",
      views: 8340,
      likes: 643,
      comments: 38,
      score: 85
    }
  ]

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Star className="w-5 h-5 mr-2 text-yellow-400" />
        Top Performing Content
      </h3>
      
      <div className="space-y-4">
        {topPosts.map((post, index) => (
          <div key={post.id} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium truncate">{post.title}</p>
              <p className="text-blue-200 text-sm">by {post.author}</p>
            </div>
            
            <div className="flex items-center space-x-3 text-xs text-blue-200">
              <div className="flex items-center">
                <Eye className="w-3 h-3 mr-1" />
                {(post.views / 1000).toFixed(1)}K
              </div>
              <div className="flex items-center">
                <Heart className="w-3 h-3 mr-1" />
                {post.likes}
              </div>
              <div className="flex items-center">
                <MessageCircle className="w-3 h-3 mr-1" />
                {post.comments}
              </div>
            </div>
            
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">{post.score}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopContent