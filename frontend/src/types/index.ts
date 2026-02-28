export type EquipmentStatus = 'ACTIVE' | 'INACTIVE' | 'UNDER_MAINTENANCE' | 'Active' | 'Inactive' | 'Under Maintenance';

export interface EquipmentType {
    id: number;
    name: string;
}

export interface Equipment {
    id: number;
    name: string;
    typeId: number;
    type: EquipmentType;
    status: EquipmentStatus;
    lastCleanedDate: string;
}

export interface MaintenanceLog {
    id: number;
    equipmentId: number;
    equipmentName: string;
    maintenanceDate: string;
    notes: string;
    performedBy: string;
}
