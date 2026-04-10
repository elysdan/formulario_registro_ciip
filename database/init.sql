CREATE DATABASE form_registro;

\c form_registro;

CREATE TABLE IF NOT EXISTS registros_contacto (
    id SERIAL PRIMARY KEY,
    razon_social VARCHAR(255) NOT NULL,
    rif VARCHAR(50) NOT NULL,
    ciudad VARCHAR(255) NOT NULL,
    telefono VARCHAR(50) NOT NULL,
    persona_contacto VARCHAR(255) NOT NULL,
    cargo VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    email_adicional VARCHAR(255),
    mensaje TEXT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
