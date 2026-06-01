CREATE DATABASE IF NOT EXISTS btbms;
USE btbms;

CREATE TABLE IF NOT EXISTS UserAccount (
  userid INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  passwordhash VARCHAR(255) NOT NULL,
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Passenger (
  passengerid INT AUTO_INCREMENT PRIMARY KEY,
  firstname VARCHAR(80) NOT NULL,
  lastname VARCHAR(80) NOT NULL,
  telephone VARCHAR(25) NOT NULL UNIQUE,
  nationalid VARCHAR(30) NOT NULL UNIQUE,
  gender ENUM('Male', 'Female', 'Other') NOT NULL,
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_passenger_name (lastname, firstname)
);

CREATE TABLE IF NOT EXISTS Route (
  routecode VARCHAR(20) PRIMARY KEY,
  origin VARCHAR(80) NOT NULL,
  destination VARCHAR(80) NOT NULL,
  distancekm DECIMAL(8,2) NOT NULL CHECK (distancekm > 0),
  ticketprice DECIMAL(10,2) NOT NULL CHECK (ticketprice >= 0),
  servicetax DECIMAL(10,2) NOT NULL DEFAULT 0 CHECK (servicetax >= 0),
  INDEX idx_route_origin_destination (origin, destination)
);

CREATE TABLE IF NOT EXISTS Booking (
  bookingid INT AUTO_INCREMENT PRIMARY KEY,
  seatnumber VARCHAR(10) NOT NULL,
  traveldate DATE NOT NULL,
  paymentstatus ENUM('Paid', 'Pending', 'Cancelled') NOT NULL DEFAULT 'Pending',
  passengerid INT NOT NULL,
  routecode VARCHAR(20) NOT NULL,
  createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_booking_passenger
    FOREIGN KEY (passengerid) REFERENCES Passenger(passengerid)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT fk_booking_route
    FOREIGN KEY (routecode) REFERENCES Route(routecode)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,
  CONSTRAINT uq_route_seat_date UNIQUE (routecode, seatnumber, traveldate),
  INDEX idx_booking_traveldate (traveldate),
  INDEX idx_booking_paymentstatus (paymentstatus),
  INDEX idx_booking_passenger (passengerid)
);

INSERT INTO UserAccount (username, passwordhash)
VALUES
  ('admin', '$2a$10$7xDKniQmXU7c08SlqWusteIW1vEFcqT2lzaTYa34kI4fh6bgJuHdu')
ON DUPLICATE KEY UPDATE
  username = VALUES(username);

INSERT INTO Route (routecode, origin, destination, distancekm, ticketprice, servicetax)
VALUES
  ('kgl-msz', 'Kigali', 'Musanze', 103.00, 3000.00, 200.00),
  ('kgl-huy', 'Kigali', 'Huye', 133.00, 2500.00, 150.00),
  ('kgl-rbv', 'Kigali', 'Rubavu', 154.00, 4000.00, 300.00),
  ('kgl-rwm', 'Kigali', 'Rwamagana', 50.00, 1500.00, 100.00)
ON DUPLICATE KEY UPDATE
  origin = VALUES(origin),
  destination = VALUES(destination),
  distancekm = VALUES(distancekm),
  ticketprice = VALUES(ticketprice),
  servicetax = VALUES(servicetax);
