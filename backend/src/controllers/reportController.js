const pool = require('../config/db');

exports.monthlyPassengerBookingReport = async (req, res, next) => {
  try {
    const month = req.query.month || new Date().toISOString().slice(0, 7);
    const [year, monthNumber] = month.split('-').map(Number);
    if (!year || !monthNumber || monthNumber < 1 || monthNumber > 12) {
      return res.status(400).json({ message: 'Month must use YYYY-MM format' });
    }
    const startDate = `${month}-01`;
    const nextMonth = new Date(Date.UTC(year, monthNumber, 1)).toISOString().slice(0, 10);
    const [rows] = await pool.query(
      `SELECT p.firstname, p.lastname,
              CONCAT(r.origin, ' - ', r.destination) AS route,
              b.seatnumber, b.traveldate, r.ticketprice, b.paymentstatus
       FROM Booking b
       JOIN Passenger p ON p.passengerid = b.passengerid
       JOIN Route r ON r.routecode = b.routecode
       WHERE b.traveldate >= ? AND b.traveldate < ?
       ORDER BY b.traveldate, r.destination, b.seatnumber`,
      [startDate, nextMonth]
    );

    const [summaryRows] = await pool.query(
      `SELECT COUNT(*) AS totalbookings,
              SUM(CASE WHEN b.paymentstatus = 'Paid' THEN r.ticketprice ELSE 0 END) AS ticketrevenue,
              SUM(CASE WHEN b.paymentstatus = 'Paid' THEN r.servicetax ELSE 0 END) AS servicetax,
              SUM(CASE WHEN b.paymentstatus = 'Paid' THEN r.ticketprice + r.servicetax ELSE 0 END) AS totalrevenue
       FROM Booking b
       JOIN Route r ON r.routecode = b.routecode
       WHERE b.traveldate >= ? AND b.traveldate < ?`,
      [startDate, nextMonth]
    );

    res.json({ month, summary: summaryRows[0], rows });
  } catch (err) {
    next(err);
  }
};
