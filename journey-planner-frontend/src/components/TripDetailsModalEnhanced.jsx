import React, { useState, useEffect } from 'react'
import { X, Plus, Trash2, Image, FileText, Hotel, Package, Phone, FileCheck, Save } from 'lucide-react'
import { journeyService } from '../services/api'

export default function TripDetailsModal({ journey, isOpen, onClose, onSuccess }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(false)
  
  // State for all features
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
  const [status, setStatus] = useState(journey?.status || 'PLANNED')
  const [budget, setBudget] = useState(journey?.budget || 0)
  
  // Temporary inputs
  const [newExpense, setNewExpense] = useState({ description: '', amount: '' })
  const [newPhotoUrl, setNewPhotoUrl] = useState('')
  const [newPackingItem, setNewPackingItem] = useState('')
  const [newContact, setNewContact] = useState({ name: '', phone: '', relation: '' })
  const [newDocument, setNewDocument] = useState({ name: '', obtained: false })

  // Sync state when journey prop changes
  useEffect(() => {
    if (journey) {
      setExpenses(journey?.expenses ? (typeof journey.expenses === 'string' ? JSON.parse(journey.expenses) : journey.expenses) : [])
      setPhotos(journey?.photos ? (typeof journey.photos === 'string' ? JSON.parse(journey.photos) : journey.photos) : [])
      setPackingList(journey?.packingList ? (typeof journey.packingList === 'string' ? JSON.parse(journey.packingList) : journey.packingList) : [])
      setEmergencyContacts(journey?.emergencyContacts ? (typeof journey.emergencyContacts === 'string' ? JSON.parse(journey.emergencyContacts) : journey.emergencyContacts) : [])
      setDocuments(journey?.documents ? (typeof journey.documents === 'string' ? JSON.parse(journey.documents) : journey.documents) : [])
      setNotes(journey?.notes || '')
      setHotelInfo({
        hotelName: journey?.hotelName || '',
        hotelAddress: journey?.hotelAddress || '',
        checkIn: journey?.checkIn || '',
        checkOut: journey?.checkOut || ''
      })
      setStatus(journey?.status || 'PLANNED')
      setBudget(journey?.budget || 0)
    }
  }, [journey])

  if (!isOpen || !journey) return null

  const totalSpent = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount || 0), 0)
  const remaining = (journey.budget || 0) - totalSpent
  const percentageUsed = journey.budget ? (totalSpent / journey.budget) * 100 : 0

  const saveAll = async () => {
    setLoading(true)
    try {
      const updateData = {
        ...journey,
        expenses: JSON.stringify(expenses),
        photos: JSON.stringify(photos),
        packingList: JSON.stringify(packingList),
        emergencyContacts: JSON.stringify(emergencyContacts),
        documents: JSON.stringify(documents),
        notes,
        ...hotelInfo,
        status,
        budget,
        spent: totalSpent
      }
      console.log('Saving journey with photos:', updateData.photos)
      await journeyService.update(journey.id, updateData)
      alert('✅ Changes saved successfully!')
      onSuccess()
    } catch (error) {
      console.error('Failed to update:', error)
      alert('❌ Failed to save changes: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'budget', label: 'Budget', icon: FileText },
    { id: 'photos', label: 'Photos', icon: Image },
    { id: 'hotel', label: 'Hotel', icon: Hotel },
    { id: 'packing', label: 'Packing', icon: Package },
    { id: 'contacts', label: 'Contacts', icon: Phone },
    { id: 'documents', label: 'Documents', icon: FileCheck }
  ]

  const statusOptions = [
    { value: 'PLANNED', emoji: '📋', label: 'Planned', color: 'bg-blue-100 text-blue-800' },
    { value: 'ONGOING', emoji: '✈️', label: 'Ongoing', color: 'bg-orange-100 text-orange-800' },
    { value: 'COMPLETED', emoji: '✅', label: 'Completed', color: 'bg-green-100 text-green-800' }
  ]

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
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

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-4 border-b border-slate-200 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Trip Status</label>
                <div className="flex gap-2">
                  {statusOptions.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setStatus(s.value)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        status === s.value ? s.color : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {s.emoji} {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Trip Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about your trip..."
                  className="input-field min-h-[120px]"
                  rows={5}
                />
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <h3 className="font-bold text-slate-900 mb-2">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-slate-600">Mode</p>
                    <p className="font-semibold">{journey.modeOfTravel}</p>
                  </div>
                  <div>
                    <p className="text-slate-600">Budget</p>
                    <p className="font-semibold">${journey.budget?.toFixed(2) || '0.00'}</p>
                  </div>
                  <div>
                    <p className="text-slate-600">Photos</p>
                    <p className="font-semibold">{photos.length} uploaded</p>
                  </div>
                  <div>
                    <p className="text-slate-600">Packed Items</p>
                    <p className="font-semibold">{packingList.filter(i => i.packed).length}/{packingList.length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Budget Tab */}
          {activeTab === 'budget' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
                <h3 className="text-lg font-bold text-slate-900 mb-4">💰 Budget Overview</h3>
                
                {/* Budget Input */}
                <div className="mb-4 bg-white rounded-lg p-3">
                  <label className="text-sm text-slate-600 mb-2 block">Set Budget</label>
                  <div className="flex gap-2">
                    <span className="text-xl font-bold">$</span>
                    <input
                      type="number"
                      value={budget}
                      onChange={(e) => setBudget(parseFloat(e.target.value) || 0)}
                      className="input-field flex-1 text-lg"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-white rounded-lg p-3">
                    <p className="text-sm text-slate-600">Budget</p>
                    <p className="text-2xl font-bold text-blue-600">${budget?.toFixed(2) || '0.00'}</p>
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

              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">Expenses</h3>
                <div className="space-y-2 mb-4">
                  {expenses.length === 0 ? (
                    <p className="text-sm text-slate-500 italic">No expenses yet</p>
                  ) : (
                    expenses.map((expense, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                        <p className="text-sm font-medium text-slate-900">{expense.description}</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-bold text-slate-900">${parseFloat(expense.amount).toFixed(2)}</p>
                          <button
                            onClick={() => setExpenses(expenses.filter((_, i) => i !== idx))}
                            className="p-1 hover:bg-red-100 text-red-600 rounded"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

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
                      onClick={() => {
                        if (newExpense.description && newExpense.amount) {
                          setExpenses([...expenses, { ...newExpense, amount: parseFloat(newExpense.amount) }])
                          setNewExpense({ description: '', amount: '' })
                        }
                      }}
                      className="btn-primary px-3 py-2 text-sm flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" /> Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">📸 Trip Photos</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {photos.length === 0 ? (
                  <p className="text-sm text-slate-500 italic col-span-full">No photos yet</p>
                ) : (
                  photos.map((photo, idx) => (
                    <div key={idx} className="relative rounded-lg overflow-hidden group">
                      <img src={photo} alt={`Photo ${idx + 1}`} className="w-full h-32 object-cover" />
                      <button
                        onClick={() => setPhotos(photos.filter((_, i) => i !== idx))}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                <input
                  type="text"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  placeholder="Paste image URL..."
                  className="input-field text-sm"
                />
                <button
                  onClick={() => {
                    if (newPhotoUrl.trim()) {
                      setPhotos([...photos, newPhotoUrl.trim()])
                      setNewPhotoUrl('')
                    }
                  }}
                  className="w-full btn-primary py-2 text-sm flex items-center justify-center gap-2"
                >
                  <Image className="w-4 h-4" /> Add Photo
                </button>
              </div>
            </div>
          )}

          {/* Hotel Tab */}
          {activeTab === 'hotel' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">🏨 Accommodation</h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Hotel Name</label>
                <input
                  type="text"
                  value={hotelInfo.hotelName}
                  onChange={(e) => setHotelInfo({ ...hotelInfo, hotelName: e.target.value })}
                  placeholder="e.g., Hilton Downtown"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
                <textarea
                  value={hotelInfo.hotelAddress}
                  onChange={(e) => setHotelInfo({ ...hotelInfo, hotelAddress: e.target.value })}
                  placeholder="Full address..."
                  className="input-field"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Check-in</label>
                  <input
                    type="date"
                    value={hotelInfo.checkIn}
                    onChange={(e) => setHotelInfo({ ...hotelInfo, checkIn: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Check-out</label>
                  <input
                    type="date"
                    value={hotelInfo.checkOut}
                    onChange={(e) => setHotelInfo({ ...hotelInfo, checkOut: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Packing Tab */}
          {activeTab === 'packing' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">📦 Packing List</h3>
              <div className="space-y-2">
                {packingList.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">No items yet</p>
                ) : (
                  packingList.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                      <label className="flex items-center gap-2 cursor-pointer flex-1">
                        <input
                          type="checkbox"
                          checked={item.packed}
                          onChange={() => {
                            const updated = [...packingList]
                            updated[idx].packed = !updated[idx].packed
                            setPackingList(updated)
                          }}
                          className="w-5 h-5 text-blue-600 rounded"
                        />
                        <span className={`text-sm font-medium ${item.packed ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                          {item.name}
                        </span>
                      </label>
                      <button
                        onClick={() => setPackingList(packingList.filter((_, i) => i !== idx))}
                        className="p-1 hover:bg-red-100 text-red-600 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newPackingItem}
                  onChange={(e) => setNewPackingItem(e.target.value)}
                  placeholder="Add item to pack..."
                  className="input-field text-sm flex-1"
                />
                <button
                  onClick={() => {
                    if (newPackingItem.trim()) {
                      setPackingList([...packingList, { name: newPackingItem.trim(), packed: false }])
                      setNewPackingItem('')
                    }
                  }}
                  className="btn-primary px-3 py-2 text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          )}

          {/* Emergency Contacts Tab */}
          {activeTab === 'contacts' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">📞 Emergency Contacts</h3>
              <div className="space-y-2">
                {emergencyContacts.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">No contacts yet</p>
                ) : (
                  emergencyContacts.map((contact, idx) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-slate-900">{contact.name}</p>
                          <p className="text-sm text-slate-600">{contact.phone}</p>
                          <p className="text-xs text-slate-500">{contact.relation}</p>
                        </div>
                        <button
                          onClick={() => setEmergencyContacts(emergencyContacts.filter((_, i) => i !== idx))}
                          className="p-1 hover:bg-red-100 text-red-600 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                <input
                  type="text"
                  value={newContact.name}
                  onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                  placeholder="Name"
                  className="input-field text-sm"
                />
                <input
                  type="tel"
                  value={newContact.phone}
                  onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                  placeholder="Phone number"
                  className="input-field text-sm"
                />
                <input
                  type="text"
                  value={newContact.relation}
                  onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                  placeholder="Relation (e.g., Family, Friend, Hotel)"
                  className="input-field text-sm"
                />
                <button
                  onClick={() => {
                    if (newContact.name && newContact.phone) {
                      setEmergencyContacts([...emergencyContacts, newContact])
                      setNewContact({ name: '', phone: '', relation: '' })
                    }
                  }}
                  className="w-full btn-primary py-2 text-sm flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Contact
                </button>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">📄 Documents Checklist</h3>
              <div className="space-y-2">
                {documents.length === 0 ? (
                  <p className="text-sm text-slate-500 italic">No documents yet</p>
                ) : (
                  documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg">
                      <label className="flex items-center gap-2 cursor-pointer flex-1">
                        <input
                          type="checkbox"
                          checked={doc.obtained}
                          onChange={() => {
                            const updated = [...documents]
                            updated[idx].obtained = !updated[idx].obtained
                            setDocuments(updated)
                          }}
                          className="w-5 h-5 text-blue-600 rounded"
                        />
                        <span className={`text-sm font-medium ${doc.obtained ? 'line-through text-slate-500' : 'text-slate-900'}`}>
                          {doc.name}
                        </span>
                        {doc.obtained && <span className="text-green-600">✓</span>}
                      </label>
                      <button
                        onClick={() => setDocuments(documents.filter((_, i) => i !== idx))}
                        className="p-1 hover:bg-red-100 text-red-600 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newDocument.name}
                  onChange={(e) => setNewDocument({ ...newDocument, name: e.target.value })}
                  placeholder="Document name (e.g., Passport, Visa, Tickets)"
                  className="input-field text-sm flex-1"
                />
                <button
                  onClick={() => {
                    if (newDocument.name.trim()) {
                      setDocuments([...documents, { name: newDocument.name.trim(), obtained: false }])
                      setNewDocument({ name: '', obtained: false })
                    }
                  }}
                  className="btn-primary px-3 py-2 text-sm flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 p-6 flex gap-3">
          <button
            onClick={saveAll}
            disabled={loading}
            className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> {loading ? 'Saving...' : 'Save All Changes'}
          </button>
          <button onClick={onClose} className="flex-1 btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
