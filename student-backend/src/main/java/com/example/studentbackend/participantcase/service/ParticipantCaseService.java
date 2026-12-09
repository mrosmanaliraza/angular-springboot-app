package com.example.studentbackend.participantcase.service;


import java.io.File;
import java.util.List;
import java.util.Map;

import tools.jackson.core.type.TypeReference;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import com.example.studentbackend.dto.TreeNodeDTO;

import tools.jackson.databind.ObjectMapper;

@Service
public class ParticipantCaseService {
	
	private final ObjectMapper mapper;
	
	public ParticipantCaseService(ObjectMapper mapper) {
		this.mapper = mapper;
	}
	
	  public List<TreeNodeDTO<Map<String,Object>>> getCaseTree(){
		  
		  try  {
				  File jsonFile = new File("C:/angularproject/my-angular-app/public/assets/participantCase.json");
				  return mapper.readValue(jsonFile, new TypeReference<>()	{});			  
	  } catch (Exception e) {
		// TODO: handle exception
		  throw new RuntimeException("Failed to load participantCase.json", e);
	}
	  }

}
