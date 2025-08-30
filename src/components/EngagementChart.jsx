import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Activity } from 'lucide-react'

const EngagementChart = () => {
  const [data, setData] = useState([
    { name: 'Mon', engagement: 65, views: 1200 },
    { name: 'Tue', engagement: 78, views: 1500 },
    { name: 'Wed', engagement: 82, views: 1800 },
    { name: 'Thu', engagement: 74, views: 1400 },
    { name: 'Fri', engagement: 89, views: 2100 },
    { name: 'Sat', engagement: 95, views: 2400 },
    { name: 'Sun', engagement: 71, views: 1600 }
  ])

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <Activity className="w-5 h-5 mr-2 text-green-400" />
        Weekly Engagement
      </h3>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="name" 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <Line 
              type="monotone" 
              dataKey="engagement" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#1D4ED8' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-between text-sm">
        <div className="text-center">
          <p className="text-blue-200">Avg. Engagement</p>
          <p className="text-white font-semibold">79.1%</p>
        </div>
        <div className="text-center">
          <p className="text-blue-200">Peak Day</p>
          <p className="text-white font-semibold">Saturday</p>
        </div>
        <div className="text-center">
          <p className="text-blue-200">Total Views</p>
          <p className="text-white font-semibold">12.3K</p>
        </div>
      </div>
    </div>
  )
}

export default EngagementChart