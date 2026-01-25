package com.JourneyyService.JourneyyService.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.JourneyyService.JourneyyService.model.Journey;

import java.util.List;
import java.util.Optional;

@Repository
public interface JourneyRepository extends JpaRepository<Journey, Long> {
    List<Journey> findBySource(String source);
    List<Journey> findByDestination(String destination);
    boolean existsBySourceAndDestination(String source, String destination);
    List<Journey> findBySourceAndDestination(String source, String destination);

}