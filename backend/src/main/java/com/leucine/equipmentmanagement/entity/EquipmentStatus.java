package com.leucine.equipmentmanagement.entity;

public enum EquipmentStatus {
    ACTIVE("Active"),
    INACTIVE("Inactive"),
    UNDER_MAINTENANCE("Under Maintenance");

    private final String displayName;

    EquipmentStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
