package com.journeyplanner.journeyplanner.model;

public class Journey {
    private Long id;
    private String source;
    private String destination;
    private String date;
    private String modeOfTravel;

    // Getters & Setters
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
}
