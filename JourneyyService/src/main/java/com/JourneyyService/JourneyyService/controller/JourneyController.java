//package com.JourneyyService.JourneyyService.controller;
//
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import com.JourneyyService.JourneyyService.model.Journey;
//import com.JourneyyService.JourneyyService.service.JourneyService;
//
//import java.util.List;
//import java.util.Set;
//
//@RestController
//@RequestMapping("/journeys")
//public class JourneyController {
//
//    private final JourneyService journeyService;
//
//    public JourneyController(JourneyService journeyService) {
//        this.journeyService = journeyService;
//    }
//
//    @PostMapping
//    public ResponseEntity<Journey> addJourney(@RequestBody Journey journey) {
//        return ResponseEntity.ok(journeyService.addJourney(journey));
//        
//    }
//
//    @GetMapping
//    public ResponseEntity<List<Journey>> getAllJourneys() {
//        return ResponseEntity.ok(journeyService.getAllJourneys());
//    }
//
//    @GetMapping("/{id}")
//    public ResponseEntity<?> getJourneyById(@PathVariable Long id) {
//        return journeyService.getJourneyById(id)
//                .map(ResponseEntity::ok)
//                .orElse(ResponseEntity.notFound().build());
//    }
//
//    @PutMapping("/{id}")
//    public ResponseEntity<?> updateJourney(@PathVariable Long id, @RequestBody Journey updatedJourney) {
//        try {
//            return ResponseEntity.ok(journeyService.updateJourney(id, updatedJourney));
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(e.getMessage());
//        }
//    }
//
//    @DeleteMapping("/{id}")
//    public ResponseEntity<?> deleteJourney(@PathVariable Long id) {
//        try {
//            journeyService.deleteJourney(id);
//            return ResponseEntity.ok("🗑 Journey deleted!");
//        } catch (RuntimeException e) {
//            return ResponseEntity.badRequest().body(e.getMessage());
//        }
//    }
//
//    @GetMapping("/source/{source}")
//    public ResponseEntity<List<Journey>> getBySource(@PathVariable String source) {
//        return ResponseEntity.ok(journeyService.findBySource(source));
//    }
//
//    @GetMapping("/destination/{destination}")
//    public ResponseEntity<List<Journey>> getByDestination(@PathVariable String destination) {
//        return ResponseEntity.ok(journeyService.findByDestination(destination));
//    }
//}

package com.JourneyyService.JourneyyService.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.JourneyyService.JourneyyService.model.Journey;
import com.JourneyyService.JourneyyService.service.JourneyService;

import java.util.List;

@RestController
@RequestMapping("/journeys")
public class JourneyController {

    private final JourneyService journeyService;

    public JourneyController(JourneyService journeyService) {
        this.journeyService = journeyService;
    }

    @PostMapping
    public ResponseEntity<Journey> addJourney(@RequestBody Journey journey) {
        try {
            return ResponseEntity.ok(journeyService.addJourney(journey));
        } catch (IllegalStateException dup) {
            return ResponseEntity.status(409).build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Journey>> getAllJourneys() {
        return ResponseEntity.ok(journeyService.getAllJourneys());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getJourneyById(@PathVariable Long id) {
        return journeyService.getJourneyById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateJourney(@PathVariable Long id, @RequestBody Journey updatedJourney) {
        try {
            return ResponseEntity.ok(journeyService.updateJourney(id, updatedJourney));
        } catch (IllegalStateException dup) {
            return ResponseEntity.status(409).body(dup.getMessage());
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJourney(@PathVariable Long id) {
        try {
            journeyService.deleteJourney(id);
            return ResponseEntity.ok("🗑 Journey deleted!");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/source/{source}")
    public ResponseEntity<List<Journey>> getBySource(@PathVariable String source) {
        return ResponseEntity.ok(journeyService.findBySource(source));
    }

    @GetMapping("/destination/{destination}")
    public ResponseEntity<List<Journey>> getByDestination(@PathVariable String destination) {
        return ResponseEntity.ok(journeyService.findByDestination(destination));
    }
}