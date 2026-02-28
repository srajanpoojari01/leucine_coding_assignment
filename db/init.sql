CREATE TYPE equipment_status AS ENUM ('Active', 'Inactive', 'Under Maintenance');

CREATE TABLE equipment_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE equipment (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type_id INTEGER REFERENCES equipment_types(id) ON DELETE RESTRICT,
    status equipment_status NOT NULL DEFAULT 'Active',
    last_cleaned_date DATE NOT NULL
);

CREATE TABLE maintenance_logs (
    id SERIAL PRIMARY KEY,
    equipment_id INTEGER REFERENCES equipment(id) ON DELETE CASCADE,
    maintenance_date DATE NOT NULL,
    notes TEXT,
    performed_by VARCHAR(255) NOT NULL
);

-- Seed Data for Equipment Types
INSERT INTO equipment_types (name) VALUES 
('Laptop'), 
('Monitor'), 
('Keyboard'), 
('Mouse'), 
('Server'), 
('Desk'), 
('Chair');
