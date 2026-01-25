import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { journeyService } from '../services/api'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Gallery({ username, onLogout, onNavigateBack }) {
    const [photos, setPhotos] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(null)

    useEffect(() => {
        const load = async () => {
            setLoading(true)
            try {
                console.log('Gallery: Component mounted, fetching journeys...')
                const journeys = await journeyService.getAll()
                console.log('Gallery: Fetched journeys:', journeys)
                console.log('Gallery: Journeys type:', typeof journeys)
                console.log('Gallery: Is array?', Array.isArray(journeys))
                
                if (!journeys || journeys.length === 0) {
                    console.log('Gallery: No journeys found or null/undefined')
                    setPhotos([])
                    setLoading(false)
                    return
                }

                const allPhotos = []
                journeys.forEach((j, idx) => {
                    console.log(`Gallery: Processing journey ${idx}:`, j)
                    let arr = []
                    try {
                        if (typeof j.photos === 'string') {
                            arr = JSON.parse(j.photos || '[]')
                        } else if (Array.isArray(j.photos)) {
                            arr = j.photos
                        }
                    } catch (e) { 
                        console.error(`Gallery: Error parsing photos for journey ${idx}:`, e)
                        arr = [] 
                    }
                    
                    arr.forEach(url => {
                        if (url && typeof url === 'string') {
                            allPhotos.push({ url, trip: `${j.source} → ${j.destination}`, date: j.date })
                        }
                    })
                })
                console.log('Gallery: Total photos found:', allPhotos.length)
                setPhotos(allPhotos)
            } catch (e) {
                console.error('Gallery: Failed to load gallery:', e)
                setPhotos([])
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    return (
        <div className="min-h-screen">
            <Navbar onLogout={onLogout} username={username} currentView="gallery" onNavigateBack={onNavigateBack} />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-slate-900">Photo Gallery</h1>
                    <p className="text-slate-600">All photos from all journeys</p>
                </div>

                {loading ? (
                    <div className="text-center py-20 text-slate-600">Loading photos...</div>
                ) : photos.length === 0 ? (
                    <div className="text-center py-20 text-slate-600">No photos found. Add photos in trip details.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {photos.map((p, idx) => (
                            <div 
                                key={idx} 
                                className="group relative rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:shadow-lg transition-shadow"
                                onClick={() => setSelectedPhotoIdx(idx)}
                            >
                                <img src={p.url} alt={`Photo ${idx+1}`} className="w-full h-40 object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                                    <div className="text-white text-xs p-2 w-full">
                                        <div className="font-semibold truncate">{p.trip}</div>
                                        <div className="opacity-80 truncate">{p.date}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Lightbox Modal */}
            {selectedPhotoIdx !== null && photos.length > 0 && (
                <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
                    {/* Close Button */}
                    <button
                        onClick={() => setSelectedPhotoIdx(null)}
                        className="absolute top-4 right-4 text-white hover:bg-black/50 p-2 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {/* Main Image */}
                    <div className="flex items-center justify-center gap-4">
                        {/* Previous Button */}
                        {selectedPhotoIdx > 0 && (
                            <button
                                onClick={() => setSelectedPhotoIdx(selectedPhotoIdx - 1)}
                                className="text-white hover:bg-black/50 p-3 rounded-full transition-colors"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>
                        )}

                        {/* Image Container */}
                        <div className="max-w-4xl max-h-[80vh] flex flex-col items-center gap-4">
                            <img 
                                src={photos[selectedPhotoIdx].url} 
                                alt={`Photo ${selectedPhotoIdx + 1}`}
                                className="max-w-4xl max-h-[70vh] object-contain rounded-lg"
                            />
                            <div className="text-white text-center">
                                <p className="text-lg font-semibold">{photos[selectedPhotoIdx].trip}</p>
                                <p className="text-sm text-gray-300">{photos[selectedPhotoIdx].date}</p>
                                <p className="text-xs text-gray-400 mt-2">{selectedPhotoIdx + 1} / {photos.length}</p>
                            </div>
                        </div>

                        {/* Next Button */}
                        {selectedPhotoIdx < photos.length - 1 && (
                            <button
                                onClick={() => setSelectedPhotoIdx(selectedPhotoIdx + 1)}
                                className="text-white hover:bg-black/50 p-3 rounded-full transition-colors"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>
                        )}
                    </div>

                    {/* Keyboard Navigation */}
                    {typeof window !== 'undefined' && (
                        <div className="hidden" onKeyDown={(e) => {
                            if (e.key === 'ArrowLeft' && selectedPhotoIdx > 0) setSelectedPhotoIdx(selectedPhotoIdx - 1)
                            if (e.key === 'ArrowRight' && selectedPhotoIdx < photos.length - 1) setSelectedPhotoIdx(selectedPhotoIdx + 1)
                            if (e.key === 'Escape') setSelectedPhotoIdx(null)
                        }} />
                    )}
                </div>
            )}
        </div>
    )
}
