import React, { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  Music, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  DollarSign,
  Users,
  BarChart3
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

export function Dashboard({ user }) {
  const [stats, setStats] = useState({
    totalTracks: 24,
    clearedSamples: 18,
    pendingClearances: 6,
    monthlyChecks: 45,
    savedFromTakedowns: 12
  })

  const [recentActivity] = useState([
    { id: 1, type: 'analysis', track: 'Summer Vibes Remix', status: 'completed', timestamp: '2 hours ago' },
    { id: 2, type: 'clearance', track: 'Underground Beat', status: 'pending', timestamp: '5 hours ago' },
    { id: 3, type: 'cleared', track: 'Midnight Flow', status: 'cleared', timestamp: '1 day ago' },
    { id: 4, type: 'flagged', track: 'Classic Breaks', status: 'flagged', timestamp: '2 days ago' },
  ])

  const monthlyData = [
    { month: 'Jan', tracks: 12, cleared: 8 },
    { month: 'Feb', tracks: 18, cleared: 14 },
    { month: 'Mar', tracks: 24, cleared: 18 },
    { month: 'Apr', tracks: 32, cleared: 28 },
    { month: 'May', tracks: 28, cleared: 24 },
    { month: 'Jun', tracks: 35, cleared: 31 },
  ]

  const weeklyActivity = [
    { day: 'Mon', checks: 4 },
    { day: 'Tue', checks: 7 },
    { day: 'Wed', checks: 12 },
    { day: 'Thu', checks: 8 },
    { day: 'Fri', checks: 15 },
    { day: 'Sat', checks: 9 },
    { day: 'Sun', checks: 6 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-muted">Welcome back! Here's your sample clearance overview.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
            <span className="text-accent-500 font-medium">{user.subscriptionPlan.toUpperCase()} Plan</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="gradient-border">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">Total Tracks</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.totalTracks}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Music className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <TrendingUp className="w-4 h-4 text-accent-500 mr-1" />
              <span className="text-accent-500">+12%</span>
              <span className="text-muted ml-1">from last month</span>
            </div>
          </div>
        </div>

        <div className="gradient-border">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">Cleared Samples</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.clearedSamples}</p>
              </div>
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="text-green-400">75%</span>
              <span className="text-muted ml-1">clearance rate</span>
            </div>
          </div>
        </div>

        <div className="gradient-border">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">Pending Clearances</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.pendingClearances}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-400" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="text-yellow-400">Avg 3 days</span>
              <span className="text-muted ml-1">to clear</span>
            </div>
          </div>
        </div>

        <div className="gradient-border">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted text-sm font-medium">DMCA Prevented</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.savedFromTakedowns}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <div className="flex items-center mt-4 text-sm">
              <span className="text-purple-400">$2,400</span>
              <span className="text-muted ml-1">potential losses saved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress Chart */}
        <div className="gradient-border">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Track Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#252138', 
                    border: '1px solid #9333ea',
                    borderRadius: '8px',
                    color: '#e4e4e7'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="tracks" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Total Tracks"
                />
                <Line 
                  type="monotone" 
                  dataKey="cleared" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Cleared"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="gradient-border">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#252138', 
                    border: '1px solid #9333ea',
                    borderRadius: '8px',
                    color: '#e4e4e7'
                  }} 
                />
                <Bar dataKey="checks" fill="#9333ea" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="gradient-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-4 bg-surface/50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.status === 'completed' ? 'bg-green-500/20' :
                    activity.status === 'pending' ? 'bg-yellow-500/20' :
                    activity.status === 'cleared' ? 'bg-blue-500/20' :
                    'bg-red-500/20'
                  }`}>
                    {activity.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-400" />}
                    {activity.status === 'pending' && <Clock className="w-5 h-5 text-yellow-400" />}
                    {activity.status === 'cleared' && <Music className="w-5 h-5 text-blue-400" />}
                    {activity.status === 'flagged' && <AlertTriangle className="w-5 h-5 text-red-400" />}
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.track}</p>
                    <p className="text-muted text-sm capitalize">{activity.type} • {activity.status}</p>
                  </div>
                </div>
                <span className="text-muted text-sm">{activity.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}