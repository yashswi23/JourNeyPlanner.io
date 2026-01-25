import React, { useEffect, useState } from 'react'
import { Plus, Search, Filter, Loader } from 'lucide-react'
import Navbar from '../components/Navbar'
import AddJourneyModal from '../components/AddJourneyModal'
import JourneyCard from '../components/JourneyCard'
import TripDetailsModal from '../components/TripDetailsModalEnhanced'
import { journeyService } from '../services/api'

export default function Dashboard({ username, onLogout, onNavigateToGallery }) {
  const [journeys, setJourneys] = useState([])
  const [filteredJourneys, setFilteredJourneys] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [selectedJourney, setSelectedJourney] = useState(null)
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterMode, setFilterMode] = useState('all')

  useEffect(() => {
    loadJourneys()
  }, [])

  const loadJourneys = async () => {
    setLoading(true)
    try {
      const data = await journeyService.getAll()
      setJourneys(data || [])
      setFilteredJourneys(data || [])
      
      // Update selectedJourney with fresh data if it exists
      if (selectedJourney && data) {
        const updated = data.find(j => j.id === selectedJourney.id)
        if (updated) {
          setSelectedJourney(updated)
        }
      }
    } catch (error) {
      console.error('Failed to load journeys:', error)
      setJourneys([])
      setFilteredJourneys([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value) => {
    setSearchQuery(value)
    filterJourneys(value, filterMode)
  }

  const handleFilterMode = (mode) => {
    setFilterMode(mode)
    filterJourneys(searchQuery, mode)
  }

  const filterJourneys = (query, mode) => {
    let results = journeys

    if (query) {
      results = results.filter(journey =>
        journey.source.toLowerCase().includes(query.toLowerCase()) ||
        journey.destination.toLowerCase().includes(query.toLowerCase())
      )
    }

    if (mode !== 'all') {
      results = results.filter(journey => journey.modeOfTravel === mode)
    }

    setFilteredJourneys(results)
  }

  const handleDeleteJourney = (id) => {
    setJourneys(prev => prev.filter(j => j.id !== id))
    setFilteredJourneys(prev => prev.filter(j => j.id !== id))
  }

  const handleAddSuccess = () => {
    loadJourneys()
  }

  const modes = ['all', 'Flight', 'Train', 'Car', 'Bus', 'Ship']
  const modeEmojis = {
    'all': '📍',
    'Flight': '✈️',
    'Train': '🚆',
    'Car': '🚗',
    'Bus': '🚌',
    'Ship': '⛴️'
  }

  return (
    <div className="page-container min-h-screen">
      <Navbar onLogout={onLogout} username={username} currentView="dashboard" onNavigateToGallery={onNavigateToGallery} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Your Journeys</h1>
          <p className="text-slate-600">Plan and organize all your travels in one place</p>
        </div>

        {/* Search & Add */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search journeys..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 input-field"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-primary flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Journey</span>
          </button>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {modes.map(mode => (
            <button
              key={mode}
              onClick={() => handleFilterMode(mode)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center gap-2 ${
                filterMode === mode
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{modeEmojis[mode]}</span>
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>

        {/* Journeys Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
              <p className="text-slate-600">Loading your journeys...</p>
            </div>
          </div>
        ) : filteredJourneys.length === 0 ? (
          <div className="text-center py-20">
            <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No journeys found</h3>
            <p className="text-slate-600 mb-6">
              {journeys.length === 0
                ? 'Start by creating your first journey'
                : 'Try adjusting your search or filters'}
            </p>
            {journeys.length === 0 && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn-primary"
              >
                Create First Journey
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJourneys.map(journey => (
              <JourneyCard
                key={journey.id}
                journey={journey}
                onDelete={handleDeleteJourney}
                onViewDetails={(journey) => {
                  setSelectedJourney(journey)
                  setIsDetailsModalOpen(true)
                }}
              />
            ))}
          </div>
        )}

        {/* Results Count */}
        {!loading && filteredJourneys.length > 0 && (
          <div className="mt-8 text-center text-sm text-slate-600">
            Showing {filteredJourneys.length} of {journeys.length} journeys
          </div>
        )}
      </main>

      <AddJourneyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleAddSuccess}
      />

      <TripDetailsModal
        journey={selectedJourney}
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false)
          setSelectedJourney(null)
        }}
        onSuccess={loadJourneys}
      />
    </div>
  )
}
