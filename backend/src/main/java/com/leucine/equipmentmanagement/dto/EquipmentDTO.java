package com.leucine.equipmentmanagement.dto;

import com.leucine.equipmentmanagement.entity.EquipmentStatus;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;

public class EquipmentDTO {
    private Long id;
    private String name;
    private Long typeId;
    private EquipmentTypeDTO type;
    private EquipmentStatus status;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate lastCleanedDate;

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getTypeId() {
        return typeId;
    }

    public void setTypeId(Long typeId) {
        this.typeId = typeId;
    }

    public EquipmentTypeDTO getType() {
        return type;
    }

    public void setType(EquipmentTypeDTO type) {
        this.type = type;
    }

    public EquipmentStatus getStatus() {
        return status;
    }

    public void setStatus(EquipmentStatus status) {
        this.status = status;
    }

    public LocalDate getLastCleanedDate() {
        return lastCleanedDate;
    }

    public void setLastCleanedDate(LocalDate lastCleanedDate) {
        this.lastCleanedDate = lastCleanedDate;
    }
}
