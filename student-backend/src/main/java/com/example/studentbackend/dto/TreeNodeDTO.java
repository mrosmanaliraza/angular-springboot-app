package com.example.studentbackend.dto;

import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;




@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class TreeNodeDTO<T> {
	
	private T data;
	private List<TreeNodeDTO<T>> children = new ArrayList<>();
	
	private TreeNodeDTO()
	{}
	
	private TreeNodeDTO(T data){
		this.data = data;
	}

	private TreeNodeDTO(T data, List<TreeNodeDTO<T>> children){
		this.data = data;
		this.children = children;
	}

	public T getData() {
		return data;
	}

	public void setData(T data) {
		this.data = data;
	}

	public List<TreeNodeDTO<T>> getChildren() {
		return children;
	}

	public void setChildren(List<TreeNodeDTO<T>> children) {
		this.children = children;
	}
	
	
	
	
}
