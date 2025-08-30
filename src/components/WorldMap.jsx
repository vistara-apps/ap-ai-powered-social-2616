import React, { useState, useEffect } from 'react'
import { MapPin, Users, Activity } from 'lucide-react'

const WorldMap = () => {
  const [activeRegions, setActiveRegions] = useState([
    { id: 1, name: 'North America', users: 3250, x: '25%', y: '35%', activity: 92 },
    { id: 2, name: 'Europe', users: 2890, x: '55%', y: '30%', activity: 87 },
    { id: 3, name: 'Asia Pacific', users: 4120, x: '75%', y: '45%', activity: 95 },
    { id: 4, name: 'South America', users: 1450, x: '35%', y: '65%', activity: 78 },
    { id: 5, name: 'Africa', users: 980, x: '55%', y: '55%', activity: 71 }
  ])

  const [selectedRegion, setSelectedRegion] = useState(null)

  return (
    <div className="glass-card p-6 h-96">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-blue-400" />
        Global Activity Map
      </h3>
      
      <div className="relative h-64 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-lg overflow-hidden">
        {/* Simulated world map background */}
        <div className="absolute inset-0 opacity-20">
          <svg viewBox="0 0 100 50" className="w-full h-full">
            {/* Simplified continent shapes */}
            <path d="M15,20 Q25,15 35,25 L40,35 Q30,40 20,35 Z" fill="currentColor" className="text-blue-300" />
            <path d="M45,18 Q55,12 65,20 L70,30 Q60,35 50,30 Z" fill="currentColor" className="text-blue-300" />
            <path d="M65,25 Q80,20 90,35 L85,45 Q75,50 70,40 Z" fill="currentColor" className="text-blue-300" />
          </svg>
        </div>

        {/* Active regions */}
        {activeRegions.map((region) => (
          <div
            key={region.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: region.x, top: region.y }}
            onClick={() => setSelectedRegion(region)}
          >
            <div className="w-4 h-4 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50">
              <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
            </div>
            
            {/* Tooltip */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-2 rounded-lg text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              <p className="font-semibold">{region.name}</p>
              <p>{region.users.toLocaleString()} users</p>
              <p>Activity: {region.activity}%</p>
            </div>
          </div>
        ))}
      </div>

      {/* Region stats */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        {activeRegions.slice(0, 3).map((region) => (
          <div key={region.id} className="text-center">
            <p className="text-white font-medium text-sm">{region.name}</p>
            <p className="text-blue-200 text-xs">{region.users.toLocaleString()} users</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WorldMap