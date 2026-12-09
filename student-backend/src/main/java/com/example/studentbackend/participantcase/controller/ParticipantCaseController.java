package com.example.studentbackend.participantcase.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.studentbackend.dto.TreeNodeDTO;
import com.example.studentbackend.participantcase.service.ParticipantCaseService;

@RestController
@RequestMapping("/api/cases")
public class ParticipantCaseController {

	
	private final ParticipantCaseService service;
	
	private ParticipantCaseController(ParticipantCaseService service) {
		this.service = service;
	}
	
	@GetMapping("/tree")
	private List<TreeNodeDTO<Map<String,Object>>> getCaseTree() {
		return service.getCaseTree();
	}
}
