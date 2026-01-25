import React, { useState } from 'react'
import { X, Plus, Trash2, Image, FileText, Hotel, Package, Phone, FileCheck } from 'lucide-react'
import { journeyService } from '../services/api'

export default function TripDetailsModal({ journey, isOpen, onClose, onSuccess }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [expenses, setExpenses] = useState(
    journey?.expenses ? (typeof journey.expenses === 'string' ? JSON.parse(journey.expenses) : journey.expenses) : []
  )
  const [photos, setPhotos] = useState(
    journey?.photos ? (typeof journey.photos === 'string' ? JSON.parse(journey.photos) : journey.photos) : []
  )
  const [packingList, setPackingList] = useState(
    journey?.packingList ? (typeof journey.packingList === 'string' ? JSON.parse(journey.packingList) : journey.packingList) : []
  )
  const [emergencyContacts, setEmergencyContacts] = useState(
    journey?.emergencyContacts ? (typeof journey.emergencyContacts === 'string' ? JSON.parse(journey.emergencyContacts) : journey.emergencyContacts) : []
  )
  const [documents, setDocuments] = useState(
    journey?.documents ? (typeof journey.documents === 'string' ? JSON.parse(journey.documents) : journey.documents) : []
  )
  const [notes, setNotes] = useState(journey?.notes || '')
  const [hotelInfo, setHotelInfo] = useState({
    hotelName: journey?.hotelName || '',
    hotelAddress: journey?.hotelAddress || '',
    checkIn: journey?.checkIn || '',
    checkOut: journey?.checkOut || ''
  })
  const [newExpense, setNewExpense] = useState({ description: '', amount: '' })
  const [newPhotoUrl, setNewPhotoUrl] = useState('')
  const [status, setStatus] = useState(journey?.status || 'PLANNED')
  const [loading, setLoading] = useState(false)

  if (!isOpen || !journey) return null

  const totalSpent = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
  const remaining = (journey.budget || 0) - totalSpent
  const percentageUsed = journey.budget ? (totalSpent / journey.budget) * 100 : 0

  const handleAddExpense = async () => {
    if (!newExpense.description || !newExpense.amount) {
      alert('Please enter description and amount')
      return
    }
    const updatedExpenses = [...expenses, { ...newExpense, amount: parseFloat(newExpense.amount) }]
    setExpenses(updatedExpenses)
    setNewExpense({ description: '', amount: '' })
    await saveChanges(updatedExpenses, photos, status)
  }

  const handleDeleteExpense = async (index) => {
    const updatedExpenses = expenses.filter((_, i) => i !== index)
    setExpenses(updatedExpenses)
    await saveChanges(updatedExpenses, photos, status)
  }

  const handleAddPhoto = async () => {
    if (!newPhotoUrl.trim()) {
      alert('Please enter a photo URL')
      return
    }
    const updatedPhotos = [...photos, newPhotoUrl.trim()]
    setPhotos(updatedPhotos)
    setNewPhotoUrl('')
    await saveChanges(expenses, updatedPhotos, status)
  }

  const handleDeletePhoto = async (index) => {
    const updatedPhotos = photos.filter((_, i) => i !== index)
    setPhotos(updatedPhotos)
    await saveChanges(expenses, updatedPhotos, status)
  }

  const handleStatusChange = async (newStatus) => {
    setStatus(newStatus)
    await saveChanges(expenses, photos, newStatus)
  }

  const saveChanges = async (updatedExpenses, updatedPhotos, updatedStatus) => {
    setLoading(true)
    try {
      await journeyService.update(journey.id, {
        ...journey,
        expenses: JSON.stringify(updatedExpenses),
        photos: JSON.stringify(updatedPhotos),
        status: updatedStatus,
        spent: updatedExpenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
      })
      onSuccess()
    } catch (error) {
      console.error('Failed to update journey:', error)
      alert('Failed to save changes')
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (tripStatus) => {
    switch(tripStatus) {
      case 'PLANNED': return 'bg-blue-100 text-blue-800'
      case 'ONGOING': return 'bg-orange-100 text-orange-800'
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusEmoji = (tripStatus) => {
    switch(tripStatus) {
      case 'PLANNED': return '📋'
      case 'ONGOING': return '✈️'
      case 'COMPLETED': return '✅'
      default: return '📍'
    }
  }

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 sticky top-0 bg-white">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {journey.source} → {journey.destination}
            </h2>
            <p className="text-sm text-slate-500 mt-1">📅 {journey.date}</p>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Trip Status</label>
            <div className="flex gap-2">
              {['PLANNED', 'ONGOING', 'COMPLETED'].map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  disabled={loading}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    status === s
                      ? getStatusColor(s)
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  } disabled:opacity-50`}
                >
                  {getStatusEmoji(s)} {s}
                </button>
              ))}
            </div>
          </div>

          {/* Budget Tracker */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
            <h3 className="text-lg font-bold text-slate-900 mb-4">💰 Budget Tracker</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-slate-600">Budget</p>
                <p className="text-2xl font-bold text-blue-600">${journey.budget?.toFixed(2) || '0.00'}</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-slate-600">Spent</p>
                <p className="text-2xl font-bold text-orange-600">${totalSpent.toFixed(2)}</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <p className="text-sm text-slate-600">Remaining</p>
                <p className={`text-2xl font-bold ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ${remaining.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white rounded-lg p-3">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-700">Budget Used</span>
                <span className="text-sm font-bold text-slate-900">{percentageUsed.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    percentageUsed > 100 ? 'bg-red-500' : percentageUsed > 80 ? 'bg-orange-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min(percentageUsed, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Expenses */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">📊 Expenses</h3>
            <div className="space-y-2 mb-4">
              {expenses.length === 0 ? (
                <p className="text-sm text-slate-500 italic">No expenses yet</p>
              ) : (
                expenses.map((expense, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{expense.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-900">${parseFloat(expense.amount).toFixed(2)}</p>
                      <button
                        onClick={() => handleDeleteExpense(idx)}
                        disabled={loading}
                        className="p-1 hover:bg-red-100 text-red-600 rounded transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add Expense */}
            <div className="bg-slate-50 rounded-lg p-3 space-y-2">
              <input
                type="text"
                value={newExpense.description}
                onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                placeholder="What did you spend on?"
                className="input-field text-sm"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                  placeholder="Amount"
                  className="input-field text-sm flex-1"
                  min="0"
                  step="0.01"
                />
                <button
                  onClick={handleAddExpense}
                  disabled={loading}
                  className="btn-primary px-3 py-2 text-sm flex items-center gap-1 disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          </div>

          {/* Photos */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">📸 Trip Photos</h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {photos.length === 0 ? (
                <p className="text-sm text-slate-500 italic col-span-2">No photos yet</p>
              ) : (
                photos.map((photo, idx) => (
                  <div key={idx} className="relative rounded-lg overflow-hidden group">
                    <img src={photo} alt={`Trip photo ${idx + 1}`} className="w-full h-32 object-cover" />
                    <button
                      onClick={() => handleDeletePhoto(idx)}
                      disabled={loading}
                      className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Add Photo */}
            <div className="bg-slate-50 rounded-lg p-3 space-y-2">
              <input
                type="text"
                value={newPhotoUrl}
                onChange={(e) => setNewPhotoUrl(e.target.value)}
                placeholder="Paste image URL..."
                className="input-field text-sm"
              />
              <button
                onClick={handleAddPhoto}
                disabled={loading}
                className="w-full btn-primary py-2 text-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Image className="w-4 h-4" /> Add Photo
              </button>
              <p className="text-xs text-slate-500 mt-2">
                💡 Tip: Use free image hosting like <a href="https://imgur.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">imgur.com</a>
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button onClick={onClose} className="w-full btn-secondary py-2">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
