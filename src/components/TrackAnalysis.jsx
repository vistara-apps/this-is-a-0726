import React, { useState } from 'react'
import { UploadZone } from './UploadZone'
import { TrackList } from './TrackList'
import { AnalysisResults } from './AnalysisResults'

export function TrackAnalysis({ user }) {
  const [tracks, setTracks] = useState([
    {
      trackId: '1',
      userId: user.userId,
      fileName: 'summer_remix_v2.mp3',
      analysisResults: {
        samplesDetected: 3,
        duration: '3:45',
        bpm: 128,
        key: 'C major'
      },
      status: 'completed',
      uploadTimestamp: new Date().toISOString()
    },
    {
      trackId: '2',
      userId: user.userId,
      fileName: 'underground_beat.wav',
      analysisResults: {
        samplesDetected: 1,
        duration: '4:12',
        bpm: 140,
        key: 'A minor'
      },
      status: 'completed',
      uploadTimestamp: new Date().toISOString()
    }
  ])
  
  const [selectedTrack, setSelectedTrack] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleUpload = async (files) => {
    const file = files[0]
    if (!file) return

    setIsAnalyzing(true)
    
    // Simulate analysis
    const newTrack = {
      trackId: Date.now().toString(),
      userId: user.userId,
      fileName: file.name,
      analysisResults: null,
      status: 'analyzing',
      uploadTimestamp: new Date().toISOString()
    }
    
    setTracks(prev => [newTrack, ...prev])
    
    // Simulate analysis completion after 3 seconds
    setTimeout(() => {
      const analysisResults = {
        samplesDetected: Math.floor(Math.random() * 5) + 1,
        duration: `${Math.floor(Math.random() * 3) + 2}:${Math.floor(Math.random() * 59).toString().padStart(2, '0')}`,
        bpm: Math.floor(Math.random() * 60) + 120,
        key: ['C major', 'D minor', 'F major', 'G major', 'A minor'][Math.floor(Math.random() * 5)]
      }
      
      setTracks(prev => prev.map(track => 
        track.trackId === newTrack.trackId 
          ? { ...track, analysisResults, status: 'completed' }
          : track
      ))
      setIsAnalyzing(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Track Analysis</h1>
        <p className="text-muted">Upload your tracks to automatically detect samples and check clearance status.</p>
      </div>

      {/* Upload Zone */}
      <UploadZone onUpload={handleUpload} isAnalyzing={isAnalyzing} />

      {/* Track List and Analysis Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Your Tracks</h2>
          <TrackList 
            tracks={tracks} 
            selectedTrack={selectedTrack}
            onSelectTrack={setSelectedTrack}
          />
        </div>
        
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Analysis Results</h2>
          <AnalysisResults track={selectedTrack} />
        </div>
      </div>
    </div>
  )
}