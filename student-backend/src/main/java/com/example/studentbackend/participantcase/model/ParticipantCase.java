/**
 * 
 */
package com.example.studentbackend.participantcase.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * 
 */
@Entity
@Table()

public class ParticipantCase {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long  id;
	
	    private String caseId;
	    private String caseName;
	    private String caseType;
	    private String caseDetail;
	    private String openDate;
	    private String assignType;
	    private String address;
	    private String primaryWorker;
	    private Boolean alert;
	    private Boolean lock;
	    private String collapsedicon;
	    private String expandedicon;
	    
	    @OneToMany(mappedBy = "participantCase",  cascade = CascadeType.ALL, fetch = FetchType.EAGER )
	    private List<CaseCategory> categoryList = new ArrayList<>();

		public long getId() {
			return id;
		}

		public void setId(long id) {
			this.id = id;
		}

		public String getCaseId() {
			return caseId;
		}

		public void setCaseId(String caseId) {
			this.caseId = caseId;
		}

		public String getCaseName() {
			return caseName;
		}

		public void setCaseName(String caseName) {
			this.caseName = caseName;
		}

		public String getCaseType() {
			return caseType;
		}

		public void setCaseType(String caseType) {
			this.caseType = caseType;
		}

		public String getCaseDetail() {
			return caseDetail;
		}

		public void setCaseDetail(String caseDetail) {
			this.caseDetail = caseDetail;
		}

		public String getOpenDate() {
			return openDate;
		}

		public void setOpenDate(String openDate) {
			this.openDate = openDate;
		}

		public String getAssignType() {
			return assignType;
		}

		public void setAssignType(String assignType) {
			this.assignType = assignType;
		}

		public String getAddress() {
			return address;
		}

		public void setAddress(String address) {
			this.address = address;
		}

		public String getPrimaryWorker() {
			return primaryWorker;
		}

		public void setPrimaryWorker(String primaryWorker) {
			this.primaryWorker = primaryWorker;
		}

		public Boolean getAlert() {
			return alert;
		}

		public void setAlert(Boolean alert) {
			this.alert = alert;
		}

		public Boolean getLock() {
			return lock;
		}

		public void setLock(Boolean lock) {
			this.lock = lock;
		}

		public String getCollapsedicon() {
			return collapsedicon;
		}

		public void setCollapsedicon(String collapsedicon) {
			this.collapsedicon = collapsedicon;
		}

		public String getExpandedicon() {
			return expandedicon;
		}

		public void setExpandedicon(String expandedicon) {
			this.expandedicon = expandedicon;
		}

		public List<CaseCategory> getCategoryList() {
			return categoryList;
		}

		public void setCategoryList(List<CaseCategory> categoryList) {
			this.categoryList = categoryList;
		}
	    
	    
	    
	
	

}
