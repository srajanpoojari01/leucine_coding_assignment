package com.leucine.equipmentmanagement.controller;

import com.leucine.equipmentmanagement.dto.MaintenanceLogDTO;
import com.leucine.equipmentmanagement.service.MaintenanceLogService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MaintenanceLogController {

    private final MaintenanceLogService maintenanceLogService;

    public MaintenanceLogController(MaintenanceLogService maintenanceLogService) {
        this.maintenanceLogService = maintenanceLogService;
    }

    @GetMapping("/equipment/{id}/maintenance")
    public ResponseEntity<List<MaintenanceLogDTO>> getLogsByEquipmentId(@PathVariable("id") Long id) {
        return ResponseEntity.ok(maintenanceLogService.getLogsByEquipmentId(id));
    }

    @PostMapping("/maintenance")
    public ResponseEntity<MaintenanceLogDTO> logMaintenance(@RequestBody MaintenanceLogDTO dto) {
        return new ResponseEntity<>(maintenanceLogService.logMaintenance(dto), HttpStatus.CREATED);
    }
}
