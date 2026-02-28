# Requirement Compliance Report

This document outlines how each project requirement has been implemented.

## Core Features

| Requirement | Implementation Details | Status |
| :--- | :--- | :--- |
| **Monorepo Structure** | Folders `/backend`, `/frontend`, and `/db` are present. | ✅ |
| **View Equipment List** | Implemented as a responsive table in `Dashboard.tsx`. | ✅ |
| **Add New Equipment** | Implemented via `EquipmentFormDialog.tsx`. | ✅ |
| **Edit Existing Equipment** | Implemented via `EquipmentFormDialog.tsx`. | ✅ |
| **Delete Equipment** | Implemented in `Dashboard.tsx` with backend hook. | ✅ |
| **Equipment Fields** | Includes Name, Dynamic Type (DB), Status (Enum), and Last Cleaned Date. | ✅ |

## Additional Workflow 1 – Maintenance

| Requirement | Implementation Details | Status |
| :--- | :--- | :--- |
| **Log Maintenance** | Implemented via `MaintenanceLogDialog.tsx`. | ✅ |
| **Auto Status Change** | Backend `MaintenanceLogService` sets status to `ACTIVE` on log creation. | ✅ |
| **Auto Date Update** | Backend `MaintenanceLogService` updates `lastCleanedDate` to log date. | ✅ |
| **Visibility** | Maintenance history is viewable via the wrench icon in the dashboard. | ✅ |

## Additional Workflow 2 – Status Constraint

| Requirement | Implementation Details | Status |
| :--- | :--- | :--- |
| **30-Day Active Rule** | Implemented in backend `EquipmentService.validateActiveStatusConstraint`. | ✅ |
| **Validation Reject** | Backend throws `BusinessRuleException` if status is `ACTIVE` and date is > 30 days. | ✅ |

## Tech Stack Compliance

-   **Backend**: Spring Boot, Spring Data JPA, H2 (In-memory for ease of use).
-   **Frontend**: React, Vite, shadcn/ui, Tailwind CSS (No raw HTML inputs, premium design).
-   **Database**: H2 (In-memory fallback for local environments).
