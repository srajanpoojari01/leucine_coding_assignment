package com.leucine.equipmentmanagement.service;

import com.leucine.equipmentmanagement.dto.EquipmentTypeDTO;
import com.leucine.equipmentmanagement.entity.EquipmentType;
import com.leucine.equipmentmanagement.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentTypeService {

    private final EquipmentTypeRepository repository;

    public EquipmentTypeService(EquipmentTypeRepository repository) {
        this.repository = repository;
    }

    public List<EquipmentTypeDTO> getAllEquipmentTypes() {
        return repository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private EquipmentTypeDTO mapToDTO(EquipmentType entity) {
        return new EquipmentTypeDTO(entity.getId(), entity.getName());
    }
}
