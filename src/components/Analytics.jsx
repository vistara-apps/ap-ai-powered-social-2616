import React, { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'
import { TrendingUp, Users, Eye, Share2, Clock } from 'lucide-react'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')

  const performanceData = [
    { name: 'Mon', posts: 12, engagement: 78, reach: 1200 },
    { name: 'Tue', posts: 15, engagement: 82, reach: 1500 },
    { name: 'Wed', posts: 8, engagement: 65, reach: 900 },
    { name: 'Thu', posts: 18, engagement: 91, reach: 1800 },
    { name: 'Fri', posts: 22, engagement: 95, reach: 2200 },
    { name: 'Sat', posts: 14, engagement: 73, reach: 1400 },
    { name: 'Sun', posts: 10, engagement: 68, reach: 1100 }
  ]

  const categoryData = [
    { name: 'Technology', value: 35, color: '#3B82F6' },
    { name: 'Science', value: 25, color: '#8B5CF6' },
    { name: 'Environment', value: 20, color: '#10B981' },
    { name: 'Business', value: 12, color: '#F59E0B' },
    { name: 'Other', value: 8, color: '#EF4444' }
  ]

  const audienceData = [
    { age: '18-24', percentage: 18 },
    { age: '25-34', percentage: 32 },
    { age: '35-44', percentage: 28 },
    { age: '45-54', percentage: 15 },
    { age: '55+', percentage: 7 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-blue-200">Deep insights into your content performance and audience</p>
        </div>
        
        <div className="flex items-center space-x-2">
          {['24h', '7d', '30d', '90d'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/10 text-blue-200 hover:bg-white/20'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm">Total Reach</p>
              <p className="text-2xl font-bold text-white">124.5K</p>
              <p className="text-green-400 text-sm">+12.3% vs last week</p>
            </div>
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <Eye className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm">Engagement Rate</p>
              <p className="text-2xl font-bold text-white">8.7%</p>
              <p className="text-green-400 text-sm">+2.1% vs last week</p>
            </div>
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm">New Followers</p>
              <p className="text-2xl font-bold text-white">1,247</p>
              <p className="text-green-400 text-sm">+18.5% vs last week</p>
            </div>
            <div className="p-3 bg-green-500/20 rounded-lg">
              <Users className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="glass-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm">Avg. Response Time</p>
              <p className="text-2xl font-bold text-white">12m</p>
              <p className="text-red-400 text-sm">+3m vs last week</p>
            </div>
            <div className="p-3 bg-yellow-500/20 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Performance Trends */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Performance Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="reach" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Content Categories */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Content Distribution</h3>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="w-40% space-y-2">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-white text-sm">{item.name}</span>
                  <span className="text-blue-200 text-sm">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Audience Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Demographics */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Audience Demographics</h3>
          <div className="space-y-4">
            {audienceData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-white text-sm">{item.age}</span>
                <div className="flex items-center space-x-3 flex-1 ml-4">
                  <div className="flex-1 bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-blue-200 text-sm w-8">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Posts */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Top Performing Posts</h3>
          <div className="space-y-4">
            {[
              { title: "AI Revolution in Healthcare", engagement: 95, views: 15420 },
              { title: "Sustainable Energy Solutions", engagement: 92, views: 12380 },
              { title: "Future of Remote Work", engagement: 88, views: 9870 },
              { title: "Quantum Computing Breakthrough", engagement: 85, views: 8340 }
            ].map((post, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{post.title}</p>
                  <p className="text-blue-200 text-xs">{post.views.toLocaleString()} views</p>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-semibold text-sm">{post.engagement}%</p>
                  <p className="text-blue-200 text-xs">engagement</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics