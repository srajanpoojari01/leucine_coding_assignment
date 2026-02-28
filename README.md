# Equipment Management System

A full-stack web application to manage laboratory equipment and their maintenance lifecycle.

## Project Structure (Monorepo)

-   `/backend`: Spring Boot application with H2 In-memory database.
-   `/frontend`: React application built with Vite, Tailwind CSS, and shadcn/ui.
-   `/db`: Database initialization scripts.

## Getting Started

### Prerequisites

-   Java 17 or higher
-   Node.js 18 or higher
-   npm

### Running the Backend

1.  Navigate to the `/backend` directory.
2.  Run the application using Maven:
    ```bash
    ./mvnw spring-boot:run
    ```

### Running the Frontend

1.  Navigate to the `/frontend` directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

-   **Dashboard**: View a table of all equipment with status badges and last cleaned dates.
-   **Add/Edit Equipment**: Create new or modify existing equipment records.
-   **Delete Equipment**: Remove equipment from the system.
-   **Maintenance Logs**: Log maintenance events for any equipment.
-   **Business Rules**:
    -   Maintenance logs automatically set equipment to "Active" and update the "Last Cleaned Date".
    -   Equipment cannot be set to "Active" if the last cleaned date is older than 30 days.
