/**
 * 
 */
package com.example.studentbackend.controller;

/**
 * 
 */
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

public class SpaController {
	
	 @RequestMapping(value = {"/{path:[^\\.]*}", "/**/{path:[^\\.]*}"})
	    public String forward() {
	        return "forward:/index.html";
	    }
	

}
