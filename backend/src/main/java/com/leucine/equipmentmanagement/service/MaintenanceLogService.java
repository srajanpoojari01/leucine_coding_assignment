package com.leucine.equipmentmanagement.service;

import com.leucine.equipmentmanagement.dto.MaintenanceLogDTO;
import com.leucine.equipmentmanagement.entity.Equipment;
import com.leucine.equipmentmanagement.entity.EquipmentStatus;
import com.leucine.equipmentmanagement.entity.MaintenanceLog;
import com.leucine.equipmentmanagement.exception.ResourceNotFoundException;
import com.leucine.equipmentmanagement.repository.EquipmentRepository;
import com.leucine.equipmentmanagement.repository.MaintenanceLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class MaintenanceLogService {
    private static final Logger logger = LoggerFactory.getLogger(MaintenanceLogService.class);

    private final MaintenanceLogRepository maintenanceLogRepository;
    private final EquipmentRepository equipmentRepository;

    public MaintenanceLogService(MaintenanceLogRepository maintenanceLogRepository,
            EquipmentRepository equipmentRepository) {
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.equipmentRepository = equipmentRepository;
    }

    public List<MaintenanceLogDTO> getLogsByEquipmentId(Long equipmentId) {
        logger.info("Fetching maintenance logs for equipment ID: {}", equipmentId);
        if (!equipmentRepository.existsById(equipmentId)) {
            logger.warn("Equipment not found with ID: {}", equipmentId);
            throw new ResourceNotFoundException("Equipment not found with id: " + equipmentId);
        }
        List<MaintenanceLogDTO> logs = maintenanceLogRepository.findByEquipmentIdOrderByMaintenanceDateDesc(equipmentId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
        logger.info("Found {} maintenance logs for equipment ID: {}", logs.size(), equipmentId);
        return logs;
    }

    public MaintenanceLogDTO logMaintenance(MaintenanceLogDTO dto) {
        logger.info("Accessing logMaintenance with dto: equipmentId={}, date={}", dto.getEquipmentId(),
                dto.getMaintenanceDate());
        Equipment equipment = equipmentRepository.findById(dto.getEquipmentId())
                .orElseThrow(() -> {
                    logger.error("Equipment not found with id: {}", dto.getEquipmentId());
                    return new ResourceNotFoundException("Equipment not found with id: " + dto.getEquipmentId());
                });

        MaintenanceLog log = new MaintenanceLog();
        log.setEquipment(equipment);
        log.setMaintenanceDate(dto.getMaintenanceDate());
        log.setNotes(dto.getNotes());
        log.setPerformedBy(dto.getPerformedBy());

        // Business Rule: Update Equipment Status and Last Cleaned Date
        equipment.setStatus(EquipmentStatus.ACTIVE);
        equipment.setLastCleanedDate(dto.getMaintenanceDate());
        equipmentRepository.save(equipment);
        logger.info("Updated equipment status to ACTIVE and last cleaned date for equipment ID: {}", equipment.getId());

        MaintenanceLog savedLog = maintenanceLogRepository.save(log);
        logger.info("Maintenance log saved successfully with ID: {}", savedLog.getId());
        return mapToDTO(savedLog);
    }

    private MaintenanceLogDTO mapToDTO(MaintenanceLog log) {
        MaintenanceLogDTO dto = new MaintenanceLogDTO();
        dto.setId(log.getId());
        dto.setEquipmentId(log.getEquipment().getId());
        dto.setEquipmentName(log.getEquipment().getName());
        dto.setMaintenanceDate(log.getMaintenanceDate());
        dto.setNotes(log.getNotes());
        dto.setPerformedBy(log.getPerformedBy());
        return dto;
    }
}
