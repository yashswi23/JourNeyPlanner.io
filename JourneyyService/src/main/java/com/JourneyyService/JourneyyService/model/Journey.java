package com.JourneyyService.JourneyyService.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import jakarta.persistence.Column;
import jakarta.persistence.Lob;

@Entity   // Marks this class as a JPA entity (maps to a table in MySQL)
@Table(
	    name = "journey",
	    uniqueConstraints = @UniqueConstraint(
	        columnNames = {"source", "destination"}
	    )
	)
public class Journey {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // Auto-increment ID
    private Long id;
    private String source;
    private String destination;
    private String date;  
    private String modeOfTravel;
    
    // New fields for enhanced features
    @Column(columnDefinition = "VARCHAR(50) DEFAULT 'PLANNED'")
    private String status = "PLANNED"; // PLANNED, ONGOING, COMPLETED
    
    @Column(columnDefinition = "DECIMAL(10,2) DEFAULT 0.00")
    private Double budget = 0.0; // Total budget for trip
    
    @Column(columnDefinition = "DECIMAL(10,2) DEFAULT 0.00")
    private Double spent = 0.0; // Amount spent so far
    
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photos = "[]"; // JSON array of photo URLs
    
    @Column(columnDefinition = "LONGTEXT")
    private String expenses = "[]"; // JSON array of expenses
    
    @Column(columnDefinition = "LONGTEXT")
    private String notes = ""; // Trip description/notes
    
    @Column(columnDefinition = "VARCHAR(255)")
    private String hotelName = ""; // Accommodation name
    
    @Column(columnDefinition = "LONGTEXT")
    private String hotelAddress = ""; // Hotel address
    
    @Column(columnDefinition = "VARCHAR(50)")
    private String checkIn = ""; // Check-in date
    
    @Column(columnDefinition = "VARCHAR(50)")
    private String checkOut = ""; // Check-out date
    
    @Column(columnDefinition = "LONGTEXT")
    private String packingList = "[]"; // JSON array of items to pack
    
    @Column(columnDefinition = "LONGTEXT")
    private String emergencyContacts = "[]"; // JSON array of emergency contacts
    
    @Column(columnDefinition = "LONGTEXT")
    private String documents = "[]"; // JSON array of document checklist
    
    // Constructors
    public Journey() {}
    public Journey(Long id, String source, String destination, String date, String modeOfTravel) {
        this.id = id;
        this.source = source;
        this.destination = destination;
        this.date = date;
        this.modeOfTravel = modeOfTravel;
        this.status = "PLANNED";
        this.budget = 0.0;
        this.spent = 0.0;
        this.photos = "[]";
        this.expenses = "[]";
        this.notes = "";
        this.hotelName = "";
        this.hotelAddress = "";
        this.checkIn = "";
        this.checkOut = "";
        this.packingList = "[]";
        this.emergencyContacts = "[]";
        this.documents = "[]";
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getModeOfTravel() { return modeOfTravel; }
    public void setModeOfTravel(String modeOfTravel) { this.modeOfTravel = modeOfTravel; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    
    public Double getBudget() { return budget; }
    public void setBudget(Double budget) { this.budget = budget; }
    
    public Double getSpent() { return spent; }
    public void setSpent(Double spent) { this.spent = spent; }
    
    public String getPhotos() { return photos; }
    public void setPhotos(String photos) { this.photos = photos; }
    
    public String getExpenses() { return expenses; }
    public void setExpenses(String expenses) { this.expenses = expenses; }
    
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public String getHotelName() { return hotelName; }
    public void setHotelName(String hotelName) { this.hotelName = hotelName; }
    
    public String getHotelAddress() { return hotelAddress; }
    public void setHotelAddress(String hotelAddress) { this.hotelAddress = hotelAddress; }
    
    public String getCheckIn() { return checkIn; }
    public void setCheckIn(String checkIn) { this.checkIn = checkIn; }
    
    public String getCheckOut() { return checkOut; }
    public void setCheckOut(String checkOut) { this.checkOut = checkOut; }
    
    public String getPackingList() { return packingList; }
    public void setPackingList(String packingList) { this.packingList = packingList; }
    
    public String getEmergencyContacts() { return emergencyContacts; }
    public void setEmergencyContacts(String emergencyContacts) { this.emergencyContacts = emergencyContacts; }
    
    public String getDocuments() { return documents; }
    public void setDocuments(String documents) { this.documents = documents; }
}
