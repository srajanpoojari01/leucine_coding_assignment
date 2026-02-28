package com.leucine.equipmentmanagement.service;

import com.leucine.equipmentmanagement.dto.EquipmentDTO;
import com.leucine.equipmentmanagement.dto.EquipmentTypeDTO;
import com.leucine.equipmentmanagement.entity.Equipment;
import com.leucine.equipmentmanagement.entity.EquipmentStatus;
import com.leucine.equipmentmanagement.entity.EquipmentType;
import com.leucine.equipmentmanagement.exception.BusinessRuleException;
import com.leucine.equipmentmanagement.exception.ResourceNotFoundException;
import com.leucine.equipmentmanagement.repository.EquipmentRepository;
import com.leucine.equipmentmanagement.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentTypeRepository equipmentTypeRepository;

    public EquipmentService(EquipmentRepository equipmentRepository, EquipmentTypeRepository equipmentTypeRepository) {
        this.equipmentRepository = equipmentRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
    }

    public List<EquipmentDTO> getAllEquipment() {
        return equipmentRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public EquipmentDTO getEquipmentById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
        return mapToDTO(equipment);
    }

    public EquipmentDTO createEquipment(EquipmentDTO dto) {
        validateActiveStatusConstraint(dto.getStatus(), dto.getLastCleanedDate());

        EquipmentType type = equipmentTypeRepository.findById(dto.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment Type not found"));

        Equipment equipment = new Equipment();
        equipment.setName(dto.getName());
        equipment.setType(type);
        equipment.setStatus(dto.getStatus());
        equipment.setLastCleanedDate(dto.getLastCleanedDate());

        Equipment savedEquipment = equipmentRepository.save(equipment);
        return mapToDTO(savedEquipment);
    }

    public EquipmentDTO updateEquipment(Long id, EquipmentDTO dto) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));

        validateActiveStatusConstraint(dto.getStatus(), dto.getLastCleanedDate());

        EquipmentType type = equipmentTypeRepository.findById(dto.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment Type not found"));

        equipment.setName(dto.getName());
        equipment.setType(type);
        equipment.setStatus(dto.getStatus());
        equipment.setLastCleanedDate(dto.getLastCleanedDate());

        Equipment updatedEquipment = equipmentRepository.save(equipment);
        return mapToDTO(updatedEquipment);
    }

    public void deleteEquipment(Long id) {
        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + id);
        }
        equipmentRepository.deleteById(id);
    }

    private void validateActiveStatusConstraint(EquipmentStatus status, LocalDate lastCleanedDate) {
        if (status == EquipmentStatus.ACTIVE) {
            if (lastCleanedDate == null) {
                throw new BusinessRuleException("Last Cleaned Date is required to set status to Active.");
            }
            long daysSinceCleaned = ChronoUnit.DAYS.between(lastCleanedDate, LocalDate.now());
            if (daysSinceCleaned > 30) {
                throw new BusinessRuleException("Equipment cannot be marked as Active if the Last Cleaned Date is older than 30 days.");
            }
        }
    }

    private EquipmentDTO mapToDTO(Equipment equipment) {
        EquipmentDTO dto = new EquipmentDTO();
        dto.setId(equipment.getId());
        dto.setName(equipment.getName());
        dto.setTypeId(equipment.getType().getId());
        
        EquipmentTypeDTO typeDTO = new EquipmentTypeDTO(equipment.getType().getId(), equipment.getType().getName());
        dto.setType(typeDTO);
        
        dto.setStatus(equipment.getStatus());
        dto.setLastCleanedDate(equipment.getLastCleanedDate());
        return dto;
    }
}
