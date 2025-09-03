import React from 'react'
import { Music, Clock, Zap, Key, ExternalLink, CheckCircle, AlertTriangle, Phone } from 'lucide-react'

export function SampleCard({ sample, variant = 'default' }) {
  const getStatusIcon = () => {
    switch (sample.status) {
      case 'cleared':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'uncleared':
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      case 'contact':
        return <Phone className="w-4 h-4 text-yellow-400" />
      default:
        return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const getStatusColor = () => {
    switch (sample.status) {
      case 'cleared':
        return 'bg-green-500/10 border-green-500/30'
      case 'uncleared':
        return 'bg-red-500/10 border-red-500/30'
      case 'contact':
        return 'bg-yellow-500/10 border-yellow-500/30'
      default:
        return 'bg-surface border-gray-700'
    }
  }

  const getActionButton = () => {
    switch (sample.status) {
      case 'cleared':
        return (
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
            License Now
          </button>
        )
      case 'uncleared':
        return (
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
            Start Clearance
          </button>
        )
      case 'contact':
        return (
          <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
            Contact Rights Holder
          </button>
        )
      default:
        return (
          <button className="w-full bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
            View Details
          </button>
        )
    }
  }

  return (
    <div className={`gradient-border transition-all hover:shadow-glow ${variant === 'licensed' ? 'ring-2 ring-green-500' : variant === 'uncleared' ? 'ring-2 ring-red-500' : ''}`}>
      <div className={`p-6 ${getStatusColor()}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="font-semibold text-white mb-1">{sample.title}</h3>
            <p className="text-muted text-sm">{sample.artist}</p>
            <span className="inline-block bg-purple-500/20 text-purple-300 text-xs px-2 py-1 rounded mt-2">
              {sample.genre}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <button className="p-1 hover:bg-surface rounded transition-colors">
              <ExternalLink className="w-4 h-4 text-muted" />
            </button>
          </div>
        </div>

        {/* Audio Info */}
        <div className="grid grid-cols-3 gap-3 mb-4 text-xs">
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3 text-purple-400" />
            <span className="text-muted">{sample.duration}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Zap className="w-3 h-3 text-purple-400" />
            <span className="text-muted">{sample.bpm} BPM</span>
          </div>
          <div className="flex items-center space-x-1">
            <Key className="w-3 h-3 text-purple-400" />
            <span className="text-muted">{sample.key}</span>
          </div>
        </div>

        {/* License Info */}
        <div className="mb-4">
          <p className="text-xs text-muted mb-1">License Terms:</p>
          <p className="text-sm text-white">{sample.licenseTerms}</p>
          <p className="text-xs text-muted mt-1">Fee: {sample.licensingFee}</p>
        </div>

        {/* Action Button */}
        {getActionButton()}
      </div>
    </div>
  )
}