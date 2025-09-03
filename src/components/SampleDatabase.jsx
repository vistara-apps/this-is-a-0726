import React, { useState } from 'react'
import { Search, Filter, Music, ExternalLink, CheckCircle, AlertTriangle } from 'lucide-react'
import { SampleCard } from './SampleCard'
import { SearchInput } from './SearchInput'
import { FilterDropdown } from './FilterDropdown'

export function SampleDatabase() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    genre: 'all',
    license: 'all',
    price: 'all'
  })

  const mockSamples = [
    {
      sampleId: '1',
      title: 'Classic Amen Break',
      artist: 'The Winstons',
      genre: 'Funk/Soul',
      licenseTerms: 'Requires clearance',
      rightsHolderContact: 'winston.music@rights.com',
      commercialAvailability: true,
      licensingFee: '$500-2000',
      duration: '0:07',
      bpm: 136,
      key: 'B♭ major',
      status: 'uncleared'
    },
    {
      sampleId: '2',
      title: 'Think Break',
      artist: 'The JBs',
      genre: 'Funk',
      licenseTerms: 'Pre-cleared for remix use',
      rightsHolderContact: 'jbrown.estate@music.com',
      commercialAvailability: true,
      licensingFee: '$200-800',
      duration: '0:03',
      bpm: 120,
      key: 'F major',
      status: 'cleared'
    },
    {
      sampleId: '3',
      title: 'Apache Break',
      artist: 'The Incredible Bongo Band',
      genre: 'Latin',
      licenseTerms: 'Contact for licensing',
      rightsHolderContact: 'bongo.rights@universal.com',
      commercialAvailability: true,
      licensingFee: '$1000-3000',
      duration: '0:05',
      bpm: 126,
      key: 'D minor',
      status: 'contact'
    },
    {
      sampleId: '4',
      title: 'Funky Drummer',
      artist: 'James Brown',
      genre: 'Funk',
      licenseTerms: 'Pre-cleared',
      rightsHolderContact: 'jb.licensing@sony.com',
      commercialAvailability: true,
      licensingFee: '$300-1200',
      duration: '0:08',
      bpm: 104,
      key: 'C major',
      status: 'cleared'
    },
    {
      sampleId: '5',
      title: 'Impeach the President',
      artist: 'The Honey Drippers',
      genre: 'Soul',
      licenseTerms: 'Requires clearance',
      rightsHolderContact: 'honey.music@warner.com',
      commercialAvailability: true,
      licensingFee: '$800-2500',
      duration: '0:06',
      bpm: 100,
      key: 'F# minor',
      status: 'uncleared'
    },
    {
      sampleId: '6',
      title: 'When the Levee Breaks',
      artist: 'Led Zeppelin',
      genre: 'Rock',
      licenseTerms: 'Contact required',
      rightsHolderContact: 'zeppelin.rights@atlantic.com',
      commercialAvailability: false,
      licensingFee: 'Contact for quote',
      duration: '0:12',
      bpm: 71,
      key: 'A minor',
      status: 'contact'
    }
  ]

  const filteredSamples = mockSamples.filter(sample => {
    const matchesSearch = sample.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sample.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         sample.genre.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesGenre = filters.genre === 'all' || sample.genre.toLowerCase().includes(filters.genre.toLowerCase())
    const matchesLicense = filters.license === 'all' || 
                          (filters.license === 'cleared' && sample.status === 'cleared') ||
                          (filters.license === 'uncleared' && sample.status === 'uncleared') ||
                          (filters.license === 'contact' && sample.status === 'contact')
    
    return matchesSearch && matchesGenre && matchesLicense
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Sample Database</h1>
        <p className="text-muted">Browse our curated collection of commercially available samples with clear licensing terms.</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput 
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by sample name, artist, or genre..."
          />
        </div>
        <div className="flex gap-3">
          <FilterDropdown
            label="Genre"
            value={filters.genre}
            onChange={(value) => setFilters(prev => ({ ...prev, genre: value }))}
            options={[
              { value: 'all', label: 'All Genres' },
              { value: 'funk', label: 'Funk' },
              { value: 'soul', label: 'Soul' },
              { value: 'rock', label: 'Rock' },
              { value: 'latin', label: 'Latin' },
              { value: 'jazz', label: 'Jazz' }
            ]}
          />
          <FilterDropdown
            label="License Status"
            value={filters.license}
            onChange={(value) => setFilters(prev => ({ ...prev, license: value }))}
            options={[
              { value: 'all', label: 'All Licenses' },
              { value: 'cleared', label: 'Pre-cleared' },
              { value: 'uncleared', label: 'Requires Clearance' },
              { value: 'contact', label: 'Contact Required' }
            ]}
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-muted">
          Showing {filteredSamples.length} of {mockSamples.length} samples
        </p>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-1">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-green-400">Pre-cleared</span>
          </div>
          <div className="flex items-center space-x-1">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-red-400">Requires clearance</span>
          </div>
        </div>
      </div>

      {/* Sample Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSamples.map((sample) => (
          <SampleCard key={sample.sampleId} sample={sample} />
        ))}
      </div>

      {filteredSamples.length === 0 && (
        <div className="text-center py-12">
          <Music className="w-16 h-16 text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No samples found</h3>
          <p className="text-muted">Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  )
}