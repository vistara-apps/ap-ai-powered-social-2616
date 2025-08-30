import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Eye, 
  Heart, 
  Share2, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  Activity
} from 'lucide-react'
import MetricCard from './MetricCard'
import WorldMap from './WorldMap'
import EngagementChart from './EngagementChart'
import TopContent from './TopContent'

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalUsers: 12847,
    totalViews: 2341567,
    engagement: 87.3,
    shares: 15923
  })

  const [trends, setTrends] = useState([
    { id: 1, topic: 'AI Technology', growth: 15.3, posts: 234 },
    { id: 2, topic: 'Climate Change', growth: 8.7, posts: 189 },
    { id: 3, topic: 'Space Exploration', growth: 23.1, posts: 156 },
    { id: 4, topic: 'Renewable Energy', growth: 11.9, posts: 201 }
  ])

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        totalViews: prev.totalViews + Math.floor(Math.random() * 50),
        engagement: prev.engagement + (Math.random() - 0.5) * 0.1
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-blue-200">Welcome back! Here's your social curation overview.</p>
        </div>
        <div className="text-blue-200 text-sm">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Users"
          value={metrics.totalUsers.toLocaleString()}
          change={12.5}
          icon={Users}
          color="blue"
        />
        <MetricCard
          title="Total Views"
          value={metrics.totalViews.toLocaleString()}
          change={8.3}
          icon={Eye}
          color="green"
        />
        <MetricCard
          title="Engagement Rate"
          value={`${metrics.engagement.toFixed(1)}%`}
          change={-2.1}
          icon={Heart}
          color="red"
        />
        <MetricCard
          title="Shares"
          value={metrics.shares.toLocaleString()}
          change={15.7}
          icon={Share2}
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* World Map */}
        <div className="lg:col-span-2">
          <WorldMap />
        </div>

        {/* Trending Topics */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
            Trending Topics
          </h3>
          <div className="space-y-4">
            {trends.map((trend) => (
              <div key={trend.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">{trend.topic}</p>
                  <p className="text-blue-200 text-sm">{trend.posts} posts</p>
                </div>
                <div className="flex items-center text-green-400">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span className="text-sm font-semibold">+{trend.growth}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EngagementChart />
        <TopContent />
      </div>
    </div>
  )
}

export default Dashboard