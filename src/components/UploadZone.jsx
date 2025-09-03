import React, { useState, useRef } from 'react'
import { Upload, Music, Loader2 } from 'lucide-react'

export function UploadZone({ onUpload, isAnalyzing }) {
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    onUpload(files)
  }

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    onUpload(files)
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="gradient-border">
      <div
        className={`p-8 transition-all duration-200 ${
          isDragOver ? 'bg-purple-500/10 border-purple-400' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileSelect}
          className="hidden"
          multiple
        />
        
        <div className="text-center">
          {isAnalyzing ? (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto">
                <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              </div>
              <h3 className="text-lg font-semibold text-white">Analyzing Track...</h3>
              <p className="text-muted">Please wait while we identify samples in your track.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto">
                <Upload className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Upload Your Track</h3>
              <p className="text-muted">Drag and drop your audio files here, or click to select</p>
              <button
                onClick={openFileDialog}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Select Files
              </button>
              <p className="text-xs text-muted">Supported formats: MP3, WAV, FLAC, M4A</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}