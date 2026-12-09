package com.example.studentbackend.model;

import jakarta.persistence.*;

/**
 * 
 */
@Entity
@Table(name = "students")
public class Student {

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;

	    @Column(nullable = false, length = 100)
	    private String firstName;
	    
	    @Column(nullable = false, length = 100)
	    private String lastName;
	    
	    @Column(nullable = false)
	    private Integer age;
	    
	    @Column(length = 20)
	    private String gender;
	    
	    @Column(nullable = false,  unique=true, length = 150)
	    private String email;
	    
	    @Column(nullable = true)
	    private Boolean isActive = true;
	    
//	    @PrePersist
//	    protected void onCreate() {
//	        this.createdAt = Instant.now();
//	        this.updatedAt = Instant.now();
//	    }
//
//	    @PreUpdate
//	    protected void onUpdate() {
//	        this.updatedAt = Instant.now();
//	    }


	
//	default constructor
	public Student() {
		// TODO Auto-generated constructor stub
		}
     
	public Student(String firstName, String lastName, Integer age, String gender, String email, Boolean isActive)
	{
		    this.firstName = firstName;
	        this.lastName = lastName;
	        this.age = age;
	        this.gender = gender;
	        this.email = email;
	        this.isActive = isActive;
	}
	
	 public Long getId() { return id; }
	    public void setId(Long id) { this.id = id; }

	    public String getFirstName() { return firstName; }
	    public void setFirstName(String firstName) { this.firstName = firstName; }

	    public String getLastName() { return lastName; }
	    public void setLastName(String lastName) { this.lastName = lastName; }

	    public Integer getAge() { return age; }
	    public void setAge(Integer age) { this.age = age; }

	    public String getGender() { return gender; }
	    public void setGender(String gender) { this.gender = gender; }

	    public String getEmail() { return email; }
	    public void setEmail(String email) { this.email = email; }

	    public Boolean getIsActive() { return isActive; }
	    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
	    
//	    public Instant getCreatedAt() { return createdAt; }
//	    public Instant getUpdatedAt() { return updatedAt; }
}
