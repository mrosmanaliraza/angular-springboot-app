package com.example.studentbackend.participantcase.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;

@Entity
@Table(name = "case_items")
@JsonIgnoreProperties(ignoreUnknown = true)
public class CaseItem {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	 // Activity Notes fields
    private String activityName;
    private String participant;
    private String activityDate;
    private String contactMethod;
    private Integer durationMinutes;
    
    // Assignment fields
    private String assignee;
    private String role;
    private String startDate;
    private String endDate;

    // Education fields
    private String courseName;
    private String caseManager;
    private String instructor;
    private String startData;
    private String grade;
    private Integer progressPercentage;

    // Common / Eligibility fields
    private String programName;
    private String eligibilityType;
    private String effectiveDate;
    private String source;
    private String amount;
    private String frequency;
    
    // Medical/Mental Health
    private String provider;
    private String type;
    private String entryDate;
    
    // Placement/Services (Level 2 & Level 3 keys with spaces)
    // Placement/Services (Level 2 & Level 3 keys with spaces)
    @JsonProperty("Placement")
    private String placement;

    @JsonProperty("Participant")
    private String placementParticipant;

    @JsonProperty("Begin Date")
    private String beginDate;

    @JsonProperty("End Date")
    private String placementEndDate;

    @JsonProperty("End Reason")
    private String endReason;

    @JsonProperty("THV With")
    private String thvWith;

    @JsonProperty("Provider")
    private String placementProvider;

    @JsonProperty("Service")
    private String service;

    @JsonProperty("Rate Setting ")
    private String rateSetting;

    @JsonProperty("Type")
    private String placementType;

    @JsonProperty("Status")
    private String placementStatus;

    private String customicon;


    
    
    @ManyToOne   
    @JoinColumn(name = "category_pk")
    @JsonIgnore
    private CaseCategory caseCategory;


 
	public Long getId() {
		return id;
	}



	public void setId(Long id) {
		this.id = id;
	}



	public String getActivityName() {
		return activityName;
	}



	public void setActivityName(String activityName) {
		this.activityName = activityName;
	}



	public String getParticipant() {
		return participant;
	}



	public void setParticipant(String participant) {
		this.participant = participant;
	}



	public String getActivityDate() {
		return activityDate;
	}



	public void setActivityDate(String activityDate) {
		this.activityDate = activityDate;
	}



	public String getContactMethod() {
		return contactMethod;
	}



	public void setContactMethod(String contactMethod) {
		this.contactMethod = contactMethod;
	}



	public Integer getDurationMinutes() {
		return durationMinutes;
	}



	public void setDurationMinutes(Integer durationMinutes) {
		this.durationMinutes = durationMinutes;
	}



	public String getAssignee() {
		return assignee;
	}



	public void setAssignee(String assignee) {
		this.assignee = assignee;
	}



	public String getRole() {
		return role;
	}



	public void setRole(String role) {
		this.role = role;
	}



	public String getStartDate() {
		return startDate;
	}



	public void setStartDate(String startDate) {
		this.startDate = startDate;
	}



	public String getEndDate() {
		return endDate;
	}



	public void setEndDate(String endDate) {
		this.endDate = endDate;
	}



	public String getCourseName() {
		return courseName;
	}



	public void setCourseName(String courseName) {
		this.courseName = courseName;
	}



	public String getCaseManager() {
		return caseManager;
	}



	public void setCaseManager(String caseManager) {
		this.caseManager = caseManager;
	}



	public String getInstructor() {
		return instructor;
	}



	public void setInstructor(String instructor) {
		this.instructor = instructor;
	}



	public String getStartData() {
		return startData;
	}



	public void setStartData(String startData) {
		this.startData = startData;
	}



	public String getGrade() {
		return grade;
	}



	public void setGrade(String grade) {
		this.grade = grade;
	}



	public Integer getProgressPercentage() {
		return progressPercentage;
	}



	public void setProgressPercentage(Integer progressPercentage) {
		this.progressPercentage = progressPercentage;
	}



	public String getProgramName() {
		return programName;
	}



	public void setProgramName(String programName) {
		this.programName = programName;
	}



	public String getEligibilityType() {
		return eligibilityType;
	}



	public void setEligibilityType(String eligibilityType) {
		this.eligibilityType = eligibilityType;
	}



	public String getEffectiveDate() {
		return effectiveDate;
	}



	public void setEffectiveDate(String effectiveDate) {
		this.effectiveDate = effectiveDate;
	}



	public String getSource() {
		return source;
	}



	public void setSource(String source) {
		this.source = source;
	}



	public String getAmount() {
		return amount;
	}



	public void setAmount(String amount) {
		this.amount = amount;
	}



	public String getFrequency() {
		return frequency;
	}



	public void setFrequency(String frequency) {
		this.frequency = frequency;
	}





	public String getType() {
		return type;
	}



	public void setType(String type) {
		this.type = type;
	}



	public String getEntryDate() {
		return entryDate;
	}



	public void setEntryDate(String entryDate) {
		this.entryDate = entryDate;
	}



	public String getProvider() {
		return provider;
	}



	public void setProvider(String provider) {
		this.provider = provider;
	}



	public String getPlacement() {
		return placement;
	}



	public void setPlacement(String placement) {
		this.placement = placement;
	}



	public String getPlacementParticipant() {
		return placementParticipant;
	}



	public void setPlacementParticipant(String placementParticipant) {
		this.placementParticipant = placementParticipant;
	}



	public String getBeginDate() {
		return beginDate;
	}



	public void setBeginDate(String beginDate) {
		this.beginDate = beginDate;
	}



	public String getPlacementEndDate() {
		return placementEndDate;
	}



	public void setPlacementEndDate(String placementEndDate) {
		this.placementEndDate = placementEndDate;
	}



	public String getEndReason() {
		return endReason;
	}



	public void setEndReason(String endReason) {
		this.endReason = endReason;
	}



	public String getThvWith() {
		return thvWith;
	}



	public void setThvWith(String thvWith) {
		this.thvWith = thvWith;
	}



	public String getPlacementProvider() {
		return placementProvider;
	}



	public void setPlacementProvider(String placementProvider) {
		this.placementProvider = placementProvider;
	}



	public String getService() {
		return service;
	}



	public void setService(String service) {
		this.service = service;
	}



	public String getRateSetting() {
		return rateSetting;
	}



	public void setRateSetting(String rateSetting) {
		this.rateSetting = rateSetting;
	}



	public String getPlacementType() {
		return placementType;
	}



	public void setPlacementType(String placementType) {
		this.placementType = placementType;
	}



	public String getPlacementStatus() {
		return placementStatus;
	}



	public void setPlacementStatus(String placementStatus) {
		this.placementStatus = placementStatus;
	}



	public String getCustomicon() {
		return customicon;
	}



	public void setCustomicon(String customicon) {
		this.customicon = customicon;
	}



	public CaseCategory getCaseCategory() {
		return caseCategory;
	}



	public void setCaseCategory(CaseCategory caseCategory) {
		this.caseCategory = caseCategory;
	}



	
    
    
    
    
    

}
