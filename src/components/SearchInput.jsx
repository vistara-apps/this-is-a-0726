import React from 'react'
import { Search } from 'lucide-react'

export function SearchInput({ value, onChange, placeholder = "Search..." }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-muted" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 bg-surface border border-gray-700 rounded-lg text-white placeholder-muted focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors"
        placeholder={placeholder}
      />
    </div>
  )
}