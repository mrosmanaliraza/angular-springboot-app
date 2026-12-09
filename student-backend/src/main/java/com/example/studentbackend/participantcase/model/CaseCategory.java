package com.example.studentbackend.participantcase.model;


import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;


@Entity
@Table(name="case_categories")
@JsonIgnoreProperties(ignoreUnknown = true)
public class CaseCategory {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	private String caseName;
	private String customicon;
	private String collapsediconString;
	private String expandetionString;
	
	
	@ManyToOne
	@JoinColumn(name = "case_pk")
	@JsonIgnore
	private ParticipantCase participantCase;
	
	@OneToMany(mappedBy = "caseCategory", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
	private List<CaseItem> caseItemList = new ArrayList<>();

	
	
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getCaseName() {
		return caseName;
	}

	public void setCaseName(String caseName) {
		this.caseName = caseName;
	}

	public String getCustomicon() {
		return customicon;
	}

	public void setCustomicon(String customicon) {
		this.customicon = customicon;
	}

	public String getCollapsediconString() {
		return collapsediconString;
	}

	public void setCollapsediconString(String collapsediconString) {
		this.collapsediconString = collapsediconString;
	}

	public String getExpandetionString() {
		return expandetionString;
	}

	public void setExpandetionString(String expandetionString) {
		this.expandetionString = expandetionString;
	}

	public ParticipantCase getParticipantCase() {
		return participantCase;
	}

	public void setParticipantCase(ParticipantCase participantCase) {
		this.participantCase = participantCase;
	}

	public List<CaseItem> getCaseItemList() {
		return caseItemList;
	}

	public void setCaseItemList(List<CaseItem> caseItemList) {
		this.caseItemList = caseItemList;
	}
	
	
	
	
	
	
	
	
	

}
