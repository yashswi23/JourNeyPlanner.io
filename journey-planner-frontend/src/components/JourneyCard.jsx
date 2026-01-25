import React from 'react'
import { Trash2, MapPin, Calendar, Plane } from 'lucide-react'
import { journeyService } from '../services/api'

const modeEmojis = {
  'Flight': '✈️',
  'Train': '🚆',
  'Car': '🚗',
  'Bus': '🚌',
  'Ship': '⛴️'
}

const statusConfig = {
  'PLANNED': { emoji: '📋', color: 'bg-blue-100 text-blue-800', label: 'Planned' },
  'ONGOING': { emoji: '✈️', color: 'bg-orange-100 text-orange-800', label: 'Ongoing' },
  'COMPLETED': { emoji: '✅', color: 'bg-green-100 text-green-800', label: 'Completed' }
}

export default function JourneyCard({ journey, onDelete, onViewDetails }) {
  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this journey?')) {
      try {
        await journeyService.delete(journey.id)
        onDelete(journey.id)
      } catch (error) {
        alert('Failed to delete journey')
      }
    }
  }

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    } catch {
      return dateString
    }
  }

  const emoji = modeEmojis[journey.modeOfTravel] || '🚗'
  const statusInfo = statusConfig[journey.status] || statusConfig['PLANNED']
  const totalSpent = journey.spent || 0
  const budget = journey.budget || 0
  const percentageUsed = budget ? (totalSpent / budget) * 100 : 0

  return (
    <div 
      className="card p-5 animate-fadeIn hover:shadow-lg transition-all duration-200 cursor-pointer"
      onClick={() => onViewDetails(journey)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="text-3xl">{emoji}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <h3 className="font-semibold text-slate-900 truncate">{journey.source}</h3>
              <span className="text-slate-400">→</span>
              <p className="font-semibold text-slate-900 truncate">{journey.destination}</p>
            </div>
            <p className="text-xs text-slate-500">{journey.modeOfTravel}</p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleDelete()
          }}
          className="ml-2 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-600 mb-3">
        <Calendar className="w-4 h-4 text-slate-400" />
        <span>{formatDate(journey.date)}</span>
      </div>

      {/* Status and Budget */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className={`rounded-lg px-3 py-1 text-xs font-medium text-center ${statusInfo.color}`}>
          {statusInfo.emoji} {statusInfo.label}
        </div>
        {budget > 0 && (
          <div className="bg-blue-50 rounded-lg px-3 py-1 text-xs font-medium text-center text-blue-800">
            💰 ${totalSpent.toFixed(0)}/${budget.toFixed(0)}
          </div>
        )}
      </div>

      {/* Budget Progress */}
      {budget > 0 && (
        <div className="mb-3">
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all ${
                percentageUsed > 100 ? 'bg-red-500' : percentageUsed > 80 ? 'bg-orange-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentageUsed, 100)}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
        <div className="text-xs text-slate-400">ID: {journey.id}</div>
        <div className="flex gap-1 text-xs">
          <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded">Journey</span>
        </div>
      </div>
    </div>
  )
}
