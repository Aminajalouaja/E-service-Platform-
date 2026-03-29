-- Run: mysql -u root -p eservices_db < seed.sql
CREATE TABLE IF NOT EXISTS users (
  idUser INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  motDePasse VARCHAR(255),
  role ENUM('client','fournisseur','admin') DEFAULT 'client',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fournisseurs (
  idFournisseur INT AUTO_INCREMENT PRIMARY KEY,
  idUser INT,
  specialite VARCHAR(100),
  FOREIGN KEY (idUser) REFERENCES users(idUser) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS services (
  idService INT AUTO_INCREMENT PRIMARY KEY,
  idFournisseur INT,
  nom VARCHAR(100),
  description TEXT,
  categorie VARCHAR(50),
  prix DECIMAL(10,2),
  disponibilite BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (idFournisseur) REFERENCES fournisseurs(idFournisseur) ON DELETE CASCADE
);

-- Seed data
INSERT INTO users (nom, email, motDePasse, role) VALUES 
('Test Fournisseur', 'fournisseur@test.com', '$2a$10$K.ExampleHash', 'fournisseur'),
('Test Client', 'client@test.com', '$2a$10$K.ExampleHash', 'client');

INSERT INTO fournisseurs (idUser, specialite) VALUES (1, 'Plomberie');

INSERT INTO services (idFournisseur, nom, description, categorie, prix) VALUES 
(1, 'Réparation fuite', 'Réparation de fuite d\'eau rapide', 'Plomberie', 150.00),
(1, 'Installation chauffe-eau', 'Installation complète', 'Plomberie', 500.00);

SELECT 'DB seeded! Services ready ✅';
