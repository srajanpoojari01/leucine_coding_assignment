package com.leucine.equipmentmanagement.dto;

public class EquipmentTypeDTO {
    private Long id;
    private String name;

    public EquipmentTypeDTO() {}

    public EquipmentTypeDTO(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}
