const pool = require('../config/db');

const bookingSelect = `
  SELECT b.bookingid, b.seatnumber, b.traveldate, b.paymentstatus,
         b.passengerid, p.firstname, p.lastname,
         b.routecode, r.origin, r.destination, r.ticketprice, r.servicetax
  FROM Booking b
  JOIN Passenger p ON p.passengerid = b.passengerid
  JOIN Route r ON r.routecode = b.routecode
`;

exports.getBookings = async (req, res, next) => {
  try {
    const [rows] = await pool.query(`${bookingSelect} ORDER BY b.traveldate DESC, b.bookingid DESC`);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.createBooking = async (req, res, next) => {
  try {
    const { seatnumber, traveldate, paymentstatus, passengerid, routecode } = req.body;
    const [result] = await pool.query(
      'INSERT INTO Booking (seatnumber, traveldate, paymentstatus, passengerid, routecode) VALUES (?, ?, ?, ?, ?)',
      [seatnumber, traveldate, paymentstatus, passengerid, routecode]
    );
    const [rows] = await pool.query(`${bookingSelect} WHERE b.bookingid = ?`, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'This seat is already booked for the selected route and date' });
    }
    next(err);
  }
};

exports.updateBooking = async (req, res, next) => {
  try {
    const { seatnumber, traveldate, paymentstatus, passengerid, routecode } = req.body;
    const [result] = await pool.query(
      'UPDATE Booking SET seatnumber = ?, traveldate = ?, paymentstatus = ?, passengerid = ?, routecode = ? WHERE bookingid = ?',
      [seatnumber, traveldate, paymentstatus, passengerid, routecode, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    const [rows] = await pool.query(`${bookingSelect} WHERE b.bookingid = ?`, [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'This seat is already booked for the selected route and date' });
    }
    next(err);
  }
};

exports.deleteBooking = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM Booking WHERE bookingid = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    next(err);
  }
};
