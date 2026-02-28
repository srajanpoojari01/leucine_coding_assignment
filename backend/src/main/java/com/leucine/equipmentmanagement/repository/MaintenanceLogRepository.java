package com.leucine.equipmentmanagement.repository;

import com.leucine.equipmentmanagement.entity.MaintenanceLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MaintenanceLogRepository extends JpaRepository<MaintenanceLog, Long> {
    List<MaintenanceLog> findByEquipmentIdOrderByMaintenanceDateDesc(Long equipmentId);
}
