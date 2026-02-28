import axios from 'axios';
import type { Equipment, EquipmentType, MaintenanceLog } from '../types';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
});

export const getEquipmentTypes = async (): Promise<EquipmentType[]> => {
    const response = await api.get('/equipment-types');
    return response.data;
};

export const getAllEquipment = async (): Promise<Equipment[]> => {
    const response = await api.get('/equipment');
    return response.data;
};

export const createEquipment = async (data: Omit<Equipment, 'id' | 'type'>): Promise<Equipment> => {
    const response = await api.post('/equipment', data);
    return response.data;
};

export const updateEquipment = async (id: number, data: Omit<Equipment, 'id' | 'type'>): Promise<Equipment> => {
    const response = await api.put(`/equipment/${id}`, data);
    return response.data;
};

export const deleteEquipment = async (id: number): Promise<void> => {
    await api.delete(`/equipment/${id}`);
};

export const getMaintenanceLogs = async (equipmentId: number): Promise<MaintenanceLog[]> => {
    const response = await api.get(`/equipment/${equipmentId}/maintenance`);
    return response.data;
};

export const createMaintenanceLog = async (data: Omit<MaintenanceLog, 'id' | 'equipmentName'>): Promise<MaintenanceLog> => {
    const response = await api.post('/maintenance', data);
    return response.data;
};
