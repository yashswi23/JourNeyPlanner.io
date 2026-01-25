//package com.JourneyyService.JourneyyService.service;
//
//import org.springframework.stereotype.Service;
//
//import com.JourneyyService.JourneyyService.model.Journey;
//import com.JourneyyService.JourneyyService.repository.JourneyRepository;
//
//import java.util.List;
//import java.util.Optional;
//
//@Service
//public class JourneyService {
//
//    private final JourneyRepository journeyRepository;
//
//    public JourneyService(JourneyRepository journeyRepository) {
//        this.journeyRepository = journeyRepository;
//    }
//
//    public Journey addJourney(Journey journey) {
//        return journeyRepository.save(journey);
//    }
//
//    public List<Journey> getAllJourneys() {
//        return journeyRepository.findAll();
//    }
//
//    public Optional<Journey> getJourneyById(Long id) {
//        return journeyRepository.findById(id);
//    }
//
//    public Journey updateJourney(Long id, Journey updatedJourney) {
//        return journeyRepository.findById(id)
//                .map(existing -> {
//                    if (updatedJourney.getSource() != null) existing.setSource(updatedJourney.getSource());
//                    if (updatedJourney.getDestination() != null) existing.setDestination(updatedJourney.getDestination());
//                    if (updatedJourney.getDate() != null) existing.setDate(updatedJourney.getDate());
//                    if (updatedJourney.getModeOfTravel() != null) existing.setModeOfTravel(updatedJourney.getModeOfTravel());
//                    return journeyRepository.save(existing);
//                })
//                .orElseThrow(() -> new RuntimeException("Journey not found with id " + id));
//    }
//
//    public void deleteJourney(Long id) {
//        if (!journeyRepository.existsById(id)) {
//            throw new RuntimeException("Journey not found with id " + id);
//        }
//        journeyRepository.deleteById(id);
//    }
//
//    public List<Journey> findBySource(String source) {
//        return journeyRepository.findBySource(source);
//    }
//
//    public List<Journey> findByDestination(String destination) {
//        return journeyRepository.findByDestination(destination);
//    }
//}



package com.JourneyyService.JourneyyService.service;

import org.springframework.stereotype.Service;

import com.JourneyyService.JourneyyService.model.Journey;
import com.JourneyyService.JourneyyService.repository.JourneyRepository;

import java.util.List;
import java.util.Optional;

@Service
public class JourneyService {

    private final JourneyRepository journeyRepository;

    public JourneyService(JourneyRepository journeyRepository) {
        this.journeyRepository = journeyRepository;
    }

    public Journey addJourney(Journey journey) {
        // Prevent duplicates with same (source, destination)
        if (journey.getSource() != null && journey.getDestination() != null) {
            boolean duplicate = journeyRepository.existsBySourceAndDestination(
                    journey.getSource(), journey.getDestination());
            if (duplicate) {
                throw new IllegalStateException("A journey with the same source and destination already exists");
            }
        }
        return journeyRepository.save(journey);
    }

    public List<Journey> getAllJourneys() {
        return journeyRepository.findAll();
    }

    public Optional<Journey> getJourneyById(Long id) {
        return journeyRepository.findById(id);
    }

    public Journey updateJourney(Long id, Journey updatedJourney) {
        return journeyRepository.findById(id)
                .map(existing -> {
                    String newSource = updatedJourney.getSource() != null ? updatedJourney.getSource() : existing.getSource();
                    String newDestination = updatedJourney.getDestination() != null ? updatedJourney.getDestination() : existing.getDestination();

                    // If source/destination are changing to an existing pair, block it
                    if (newSource != null && newDestination != null) {
                        boolean duplicate = journeyRepository.existsBySourceAndDestination(newSource, newDestination);
                        // Allow if the duplicate is actually this same record
                        if (duplicate) {
                            List<Journey> matches = journeyRepository.findBySourceAndDestination(newSource, newDestination);
                            boolean onlySelf = matches.size() == 1 && matches.get(0).getId().equals(existing.getId());
                            if (!onlySelf) {
                                throw new IllegalStateException("A journey with the same source and destination already exists");
                            }
                        }
                    }

                    if (updatedJourney.getSource() != null) existing.setSource(updatedJourney.getSource());
                    if (updatedJourney.getDestination() != null) existing.setDestination(updatedJourney.getDestination());
                    if (updatedJourney.getDate() != null) existing.setDate(updatedJourney.getDate());
                    if (updatedJourney.getModeOfTravel() != null) existing.setModeOfTravel(updatedJourney.getModeOfTravel());
                    if (updatedJourney.getStatus() != null) existing.setStatus(updatedJourney.getStatus());
                    if (updatedJourney.getBudget() != null) existing.setBudget(updatedJourney.getBudget());
                    if (updatedJourney.getSpent() != null) existing.setSpent(updatedJourney.getSpent());
                    if (updatedJourney.getPhotos() != null) existing.setPhotos(updatedJourney.getPhotos());
                    if (updatedJourney.getExpenses() != null) existing.setExpenses(updatedJourney.getExpenses());
                    if (updatedJourney.getNotes() != null) existing.setNotes(updatedJourney.getNotes());
                    if (updatedJourney.getHotelName() != null) existing.setHotelName(updatedJourney.getHotelName());
                    if (updatedJourney.getHotelAddress() != null) existing.setHotelAddress(updatedJourney.getHotelAddress());
                    if (updatedJourney.getCheckIn() != null) existing.setCheckIn(updatedJourney.getCheckIn());
                    if (updatedJourney.getCheckOut() != null) existing.setCheckOut(updatedJourney.getCheckOut());
                    if (updatedJourney.getPackingList() != null) existing.setPackingList(updatedJourney.getPackingList());
                    if (updatedJourney.getEmergencyContacts() != null) existing.setEmergencyContacts(updatedJourney.getEmergencyContacts());
                    if (updatedJourney.getDocuments() != null) existing.setDocuments(updatedJourney.getDocuments());
                    return journeyRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Journey not found with id " + id));
    }

    public void deleteJourney(Long id) {
        if (!journeyRepository.existsById(id)) {
            throw new RuntimeException("Journey not found with id " + id);
        }
        journeyRepository.deleteById(id);
    }

    public List<Journey> findBySource(String source) {
        return journeyRepository.findBySource(source);
    }

    public List<Journey> findByDestination(String destination) {
        return journeyRepository.findByDestination(destination);
    }
}