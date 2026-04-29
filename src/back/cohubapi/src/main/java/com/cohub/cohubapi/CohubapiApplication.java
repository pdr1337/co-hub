package com.cohub.cohubapi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class CohubapiApplication {

	public static void main(String[] args) {
		SpringApplication.run(CohubapiApplication.class, args);
	}

}
