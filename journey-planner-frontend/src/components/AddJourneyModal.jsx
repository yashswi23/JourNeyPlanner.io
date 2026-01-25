import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { journeyService } from '../services/api'

export default function AddJourneyModal({ isOpen, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    source: '',
    destination: '',
    date: '',
    modeOfTravel: '',
    budget: '',
    status: 'PLANNED'
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const journey = {
        source: formData.source.trim(),
        destination: formData.destination.trim(),
        date: formData.date,
        modeOfTravel: formData.modeOfTravel,
        budget: parseFloat(formData.budget) || 0,
        status: formData.status,
        photos: '[]',
        expenses: '[]',
        spent: 0
      }

      if (!journey.source || !journey.destination || !journey.date || !journey.modeOfTravel) {
        throw new Error('All fields are required')
      }

      await journeyService.create(journey)
      setFormData({ source: '', destination: '', date: '', modeOfTravel: '', budget: '', status: 'PLANNED' })
      onSuccess()
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-slate-900">Add New Journey</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">From</label>
            <input
              type="text"
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., New York"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">To</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Los Angeles"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Travel Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Mode of Travel</label>
            <select
              name="modeOfTravel"
              value={formData.modeOfTravel}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">Select a mode</option>
              <option value="Flight">✈️ Flight</option>
              <option value="Train">🚆 Train</option>
              <option value="Car">🚗 Car</option>
              <option value="Bus">🚌 Bus</option>
              <option value="Ship">⛴️ Ship</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Trip Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="input-field"
            >
              <option value="PLANNED">📋 Planned</option>
              <option value="ONGOING">✈️ Ongoing</option>
              <option value="COMPLETED">✅ Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Budget ($)</label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., 2000"
              min="0"
              step="0.01"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Journey'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
