import React from 'react'
import { Music, Clock, Zap, Key, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react'

export function AnalysisResults({ track }) {
  const mockSampleDetections = track ? [
    {
      detectionId: '1',
      sampleStartTime: '0:32',
      sampleEndTime: '0:48',
      sampleIdentifier: 'Classic Amen Break',
      isUncleared: true,
      matchedSample: {
        title: 'Amen Break',
        artist: 'The Winstons',
        licenseTerms: 'Requires clearance',
        licensingFee: '$500-2000'
      }
    },
    {
      detectionId: '2',
      sampleStartTime: '1:15',
      sampleEndTime: '1:23',
      sampleIdentifier: 'James Brown Grunt',
      isUncleared: false,
      matchedSample: {
        title: 'Get Up (I Feel Like Being a) Sex Machine',
        artist: 'James Brown',
        licenseTerms: 'Pre-cleared',
        licensingFee: 'Included'
      }
    },
    {
      detectionId: '3',
      sampleStartTime: '2:45',
      sampleEndTime: '2:52',
      sampleIdentifier: 'Unknown Sample',
      isUncleared: true,
      matchedSample: null
    }
  ] : []

  if (!track) {
    return (
      <div className="gradient-border">
        <div className="p-6 text-center">
          <Music className="w-12 h-12 text-gray-500 mx-auto mb-4" />
          <p className="text-muted">Select a track to view analysis results</p>
        </div>
      </div>
    )
  }

  if (track.status === 'analyzing') {
    return (
      <div className="gradient-border">
        <div className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-6 h-6 text-blue-400 animate-pulse" />
          </div>
          <p className="text-white font-medium">Analysis in progress...</p>
          <p className="text-muted text-sm mt-1">This usually takes 1-3 minutes</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Track Info */}
      <div className="gradient-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Track Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span className="text-muted text-sm">Duration:</span>
              <span className="text-white text-sm">{track.analysisResults?.duration}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-muted text-sm">BPM:</span>
              <span className="text-white text-sm">{track.analysisResults?.bpm}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Key className="w-4 h-4 text-purple-400" />
              <span className="text-muted text-sm">Key:</span>
              <span className="text-white text-sm">{track.analysisResults?.key}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Music className="w-4 h-4 text-purple-400" />
              <span className="text-muted text-sm">Samples:</span>
              <span className="text-white text-sm">{track.analysisResults?.samplesDetected}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Detections */}
      <div className="gradient-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Detected Samples</h3>
          <div className="space-y-3">
            {mockSampleDetections.map((detection) => (
              <div
                key={detection.detectionId}
                className={`p-4 rounded-lg border ${
                  detection.isUncleared 
                    ? 'bg-red-500/10 border-red-500/30' 
                    : 'bg-green-500/10 border-green-500/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {detection.isUncleared ? (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      )}
                      <span className="font-medium text-white">
                        {detection.sampleIdentifier}
                      </span>
                      <span className="text-xs text-muted">
                        {detection.sampleStartTime} - {detection.sampleEndTime}
                      </span>
                    </div>
                    
                    {detection.matchedSample ? (
                      <div className="text-sm space-y-1">
                        <p className="text-muted">
                          <span className="font-medium">Artist:</span> {detection.matchedSample.artist}
                        </p>
                        <p className="text-muted">
                          <span className="font-medium">License:</span> {detection.matchedSample.licenseTerms}
                        </p>
                        <p className="text-muted">
                          <span className="font-medium">Fee:</span> {detection.matchedSample.licensingFee}
                        </p>
                      </div>
                    ) : (
                      <p className="text-sm text-muted">
                        Sample not found in database. Manual research required.
                      </p>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    {detection.isUncleared && (
                      <button className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors">
                        Start Clearance
                      </button>
                    )}
                    <button className="bg-surface hover:bg-gray-600 text-white p-1 rounded transition-colors">
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legal Risk Assessment */}
      <div className="gradient-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Legal Risk Assessment</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <span className="text-yellow-400 font-medium">Medium Risk</span>
              <span className="text-sm text-muted">2 uncleared samples detected</span>
            </div>
            <p className="text-sm text-muted">
              We recommend clearing the identified samples before distribution to avoid potential DMCA takedowns.
            </p>
            <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-medium transition-colors">
              Generate Clearance Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}