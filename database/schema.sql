-- Database schema for Car Rental Marketing Website

CREATE TABLE IF NOT EXISTS cars (
    id SERIAL PRIMARY KEY,
    car_name VARCHAR(150) NOT NULL,
    car_model VARCHAR(150),
    model_year INT,
    color VARCHAR(50),
    plate_number VARCHAR(50) NOT NULL UNIQUE,
    body_type VARCHAR(50),
    fuel_type VARCHAR(50),
    transmission VARCHAR(50),
    engine_cc INT,
    seats INT DEFAULT 5,
    daily_rental_price NUMERIC(12,2) NOT NULL DEFAULT 0,
    weekly_rental_price NUMERIC(12,2),
    monthly_rental_price NUMERIC(12,2),
    current_km INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'available',
    image_url TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
