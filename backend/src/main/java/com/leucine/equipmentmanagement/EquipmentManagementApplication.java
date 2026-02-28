package com.leucine.equipmentmanagement;

import com.leucine.equipmentmanagement.entity.EquipmentType;
import com.leucine.equipmentmanagement.repository.EquipmentTypeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class EquipmentManagementApplication {

	public static void main(String[] args) {
		SpringApplication.run(EquipmentManagementApplication.class, args);
	}

	@Bean
	public CommandLineRunner dataLoader(EquipmentTypeRepository equipmentTypeRepository) {
		return args -> {
			if (equipmentTypeRepository.count() == 0) {
				equipmentTypeRepository.saveAll(List.of(
						new EquipmentType("Centrifuge"),
						new EquipmentType("Microscope"),
						new EquipmentType("Incubator"),
						new EquipmentType("Spectrophotometer"),
						new EquipmentType("Autoclave"),
						new EquipmentType("Biosafety Cabinet"),
						new EquipmentType("PCR Machine"),
						new EquipmentType("Magnetic Stirrer")));
			}
		};
	}
}
