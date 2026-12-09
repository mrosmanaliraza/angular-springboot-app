package com.example.studentbackend.service;

import com.example.studentbackend.model.Student;
import com.example.studentbackend.repository.StudentRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

	
	

	    private final StudentRepository studentRepository;

	    public StudentService(StudentRepository studentRepository) {
	        this.studentRepository = studentRepository;
	    }

	    // Automatically inserts sample students when the server starts
	    @PostConstruct
	    public void seedSampleData() {
	        if (studentRepository.count() == 0) {
	            studentRepository.saveAll(List.of(
	                new Student("Amina", "Al-Mansoori", 19, "Female", "amina.mansoori@example.edu", true),
	                new Student("Liam", "O'Connor", 21, "Male", "liam.oconnor@example.edu", true),
	                new Student("Priya", "Sharma", 20, "Female", "priya.sharma@example.edu", false),
	                new Student("Carlos", "Mendez", 18, "Male", "carlos.mendez@example.edu", true)
	            ));
	        }
	    }

	    public List<Student> getAllStudents() {
	        return studentRepository.findAll();
	    }

	    public Student getStudentById(Long id) {
	        return studentRepository.findById(id)
	                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
	    }

	    public Student createStudent(Student student) {
	        return studentRepository.save(student);
	    }

	    public void deleteStudent(Long id) {
	        studentRepository.deleteById(id);
	    }
}
