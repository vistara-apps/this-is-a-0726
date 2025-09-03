import React, { useState } from 'react'
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Send, 
  MessageCircle, 
  FileText,
  Calendar,
  DollarSign,
  User,
  Music
} from 'lucide-react'

export function ClearanceWorkflow({ user }) {
  const [clearanceRequests, setClearanceRequests] = useState([
    {
      requestId: '1',
      trackId: '1',
      trackName: 'Summer Vibes Remix',
      sampleId: '1',
      sampleTitle: 'Classic Amen Break',
      artist: 'The Winstons',
      status: 'pending',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      lastContact: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedFee: '$500-2000',
      communicationLog: [
        {
          id: '1',
          type: 'outgoing',
          message: 'Initial clearance request sent',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          contact: 'winston.music@rights.com'
        },
        {
          id: '2',
          type: 'incoming',
          message: 'Acknowledged request, reviewing terms',
          timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          contact: 'winston.music@rights.com'
        }
      ]
    },
    {
      requestId: '2',
      trackId: '2',
      trackName: 'Underground Beat',
      sampleId: '5',
      sampleTitle: 'Impeach the President',
      artist: 'The Honey Drippers',
      status: 'negotiating',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      lastContact: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      estimatedFee: '$1200',
      communicationLog: [
        {
          id: '1',
          type: 'outgoing',
          message: 'Initial clearance request sent',
          timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          contact: 'honey.music@warner.com'
        },
        {
          id: '2',
          type: 'incoming',
          message: 'Counter-offer: $1200 for limited commercial use',
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
          contact: 'honey.music@warner.com'
        }
      ]
    },
    {
      requestId: '3',
      trackId: '1',
      trackName: 'Summer Vibes Remix',
      sampleId: '2',
      sampleTitle: 'Think Break',
      artist: 'The JBs',
      status: 'cleared',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      lastContact: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      estimatedFee: '$600',
      agreementDetails: {
        fee: '$600',
        usage: 'Unlimited commercial use',
        territory: 'Worldwide',
        duration: 'Perpetual'
      }
    }
  ])

  const [selectedRequest, setSelectedRequest] = useState(clearanceRequests[0])
  const [newMessage, setNewMessage] = useState('')

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />
      case 'negotiating':
        return <MessageCircle className="w-4 h-4 text-blue-400" />
      case 'cleared':
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case 'rejected':
        return <AlertTriangle className="w-4 h-4 text-red-400" />
      default:
        return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-400'
      case 'negotiating':
        return 'text-blue-400'
      case 'cleared':
        return 'text-green-400'
      case 'rejected':
        return 'text-red-400'
      default:
        return 'text-gray-400'
    }
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 border-yellow-500/30'
      case 'negotiating':
        return 'bg-blue-500/20 border-blue-500/30'
      case 'cleared':
        return 'bg-green-500/20 border-green-500/30'
      case 'rejected':
        return 'bg-red-500/20 border-red-500/30'
      default:
        return 'bg-gray-500/20 border-gray-500/30'
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const newLog = {
      id: Date.now().toString(),
      type: 'outgoing',
      message: newMessage,
      timestamp: new Date().toISOString(),
      contact: selectedRequest.communicationLog[0]?.contact || 'rights@example.com'
    }

    setClearanceRequests(prev =>
      prev.map(req =>
        req.requestId === selectedRequest.requestId
          ? {
              ...req,
              communicationLog: [...req.communicationLog, newLog],
              lastContact: new Date().toISOString()
            }
          : req
      )
    )

    setSelectedRequest(prev => ({
      ...prev,
      communicationLog: [...prev.communicationLog, newLog],
      lastContact: new Date().toISOString()
    }))

    setNewMessage('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Clearance Workflow</h1>
        <p className="text-muted">Manage your sample clearance requests and track communication with rights holders.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="gradient-border">
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">{clearanceRequests.filter(r => r.status === 'pending').length}</p>
            <p className="text-sm text-muted">Pending</p>
          </div>
        </div>
        <div className="gradient-border">
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">{clearanceRequests.filter(r => r.status === 'negotiating').length}</p>
            <p className="text-sm text-muted">Negotiating</p>
          </div>
        </div>
        <div className="gradient-border">
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-green-400">{clearanceRequests.filter(r => r.status === 'cleared').length}</p>
            <p className="text-sm text-muted">Cleared</p>
          </div>
        </div>
        <div className="gradient-border">
          <div className="p-4 text-center">
            <p className="text-2xl font-bold text-purple-400">$2,400</p>
            <p className="text-sm text-muted">Total Spent</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request List */}
        <div className="lg:col-span-1">
          <h2 className="text-xl font-semibold text-white mb-4">Active Requests</h2>
          <div className="space-y-3">
            {clearanceRequests.map((request) => (
              <div
                key={request.requestId}
                onClick={() => setSelectedRequest(request)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedRequest?.requestId === request.requestId
                    ? 'bg-purple-500/20 border-purple-400 shadow-glow'
                    : 'bg-surface border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-white text-sm">{request.sampleTitle}</h4>
                    <p className="text-xs text-muted">{request.artist}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {getStatusIcon(request.status)}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded border ${getStatusBadgeColor(request.status)} ${getStatusColor(request.status)}`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                  <span className="text-xs text-muted">{request.estimatedFee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Request Details */}
        <div className="lg:col-span-2 space-y-6">
          {selectedRequest && (
            <>
              {/* Request Header */}
              <div className="gradient-border">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{selectedRequest.sampleTitle}</h3>
                      <p className="text-muted">{selectedRequest.artist}</p>
                      <p className="text-sm text-muted mt-1">Track: {selectedRequest.trackName}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-lg border ${getStatusBadgeColor(selectedRequest.status)}`}>
                      <span className={`text-sm font-medium ${getStatusColor(selectedRequest.status)}`}>
                        {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted">Created</p>
                      <p className="text-white">{new Date(selectedRequest.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted">Last Contact</p>
                      <p className="text-white">{new Date(selectedRequest.lastContact).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-muted">Estimated Fee</p>
                      <p className="text-white">{selectedRequest.estimatedFee}</p>
                    </div>
                    <div>
                      <p className="text-muted">Messages</p>
                      <p className="text-white">{selectedRequest.communicationLog.length}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agreement Details (if cleared) */}
              {selectedRequest.status === 'cleared' && selectedRequest.agreementDetails && (
                <div className="gradient-border">
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-white mb-4">Agreement Details</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted">Final Fee</p>
                        <p className="text-white font-medium">{selectedRequest.agreementDetails.fee}</p>
                      </div>
                      <div>
                        <p className="text-muted">Usage Rights</p>
                        <p className="text-white">{selectedRequest.agreementDetails.usage}</p>
                      </div>
                      <div>
                        <p className="text-muted">Territory</p>
                        <p className="text-white">{selectedRequest.agreementDetails.territory}</p>
                      </div>
                      <div>
                        <p className="text-muted">Duration</p>
                        <p className="text-white">{selectedRequest.agreementDetails.duration}</p>
                      </div>
                    </div>
                    <button className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Download Agreement
                    </button>
                  </div>
                </div>
              )}

              {/* Communication Log */}
              <div className="gradient-border">
                <div className="p-6">
                  <h4 className="text-lg font-semibold text-white mb-4">Communication Log</h4>
                  <div className="space-y-4 max-h-64 overflow-y-auto">
                    {selectedRequest.communicationLog.map((log) => (
                      <div
                        key={log.id}
                        className={`p-3 rounded-lg ${
                          log.type === 'outgoing' 
                            ? 'bg-purple-500/20 ml-8' 
                            : 'bg-blue-500/20 mr-8'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs font-medium ${
                            log.type === 'outgoing' ? 'text-purple-400' : 'text-blue-400'
                          }`}>
                            {log.type === 'outgoing' ? 'You' : log.contact}
                          </span>
                          <span className="text-xs text-muted">
                            {new Date(log.timestamp).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-white">{log.message}</p>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  {selectedRequest.status !== 'cleared' && (
                    <div className="mt-4 space-y-3">
                      <textarea
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message to the rights holder..."
                        className="w-full p-3 bg-surface border border-gray-700 rounded-lg text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                        rows={3}
                      />
                      <button
                        onClick={sendMessage}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        <Send className="w-4 h-4 inline mr-2" />
                        Send Message
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}