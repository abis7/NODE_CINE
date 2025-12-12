CREATE TABLE users (
    Id CHAR(36) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Phone VARCHAR(20),
    Password VARCHAR(255) NOT NULL
);

CREATE databese InventoryDB;
use InventoryDB;
CREATE TABLE Products (
    Id CHAR(36) PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Descripcion VARCHAR(255),
    Stock INT DEFAULT 0
);
