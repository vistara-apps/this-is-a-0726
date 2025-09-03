import React from 'react'
import { Music, Clock, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react'

export function TrackList({ tracks, selectedTrack, onSelectTrack }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'analyzing':
        return <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'flagged':
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      default:
        return <Clock className="w-4 h-4 text-yellow-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'analyzing':
        return 'text-blue-400'
      case 'completed':
        return 'text-green-400'
      case 'flagged':
        return 'text-red-400'
      default:
        return 'text-yellow-400'
    }
  }

  return (
    <div className="space-y-3">
      {tracks.map((track) => (
        <div
          key={track.trackId}
          onClick={() => onSelectTrack(track)}
          className={`p-4 rounded-lg border cursor-pointer transition-all ${
            selectedTrack?.trackId === track.trackId
              ? 'bg-purple-500/20 border-purple-400 shadow-glow'
              : 'bg-surface border-gray-700 hover:border-gray-600 hover:bg-surface/80'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h4 className="font-medium text-white">{track.fileName}</h4>
                <div className="flex items-center space-x-4 text-sm text-muted">
                  <span>{new Date(track.uploadTimestamp).toLocaleDateString()}</span>
                  {track.analysisResults && (
                    <>
                      <span>•</span>
                      <span>{track.analysisResults.duration}</span>
                      <span>•</span>
                      <span>{track.analysisResults.samplesDetected} samples detected</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(track.status)}
              <span className={`text-sm font-medium capitalize ${getStatusColor(track.status)}`}>
                {track.status}
              </span>
            </div>
          </div>
        </div>
      ))}
      
      {tracks.length === 0 && (
        <div className="text-center py-8">
          <Music className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-muted">No tracks uploaded yet</p>
        </div>
      )}
    </div>
  )
}