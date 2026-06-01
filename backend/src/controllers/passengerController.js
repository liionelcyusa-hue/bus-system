const pool = require('../config/db');

exports.getPassengers = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT passengerid, firstname, lastname, telephone, nationalid, gender FROM Passenger ORDER BY passengerid DESC'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.createPassenger = async (req, res, next) => {
  try {
    const { firstname, lastname, telephone, nationalid, gender } = req.body;
    const [result] = await pool.query(
      'INSERT INTO Passenger (firstname, lastname, telephone, nationalid, gender) VALUES (?, ?, ?, ?, ?)',
      [firstname, lastname, telephone, nationalid, gender]
    );
    res.status(201).json({ passengerid: result.insertId, firstname, lastname, telephone, nationalid, gender });
  } catch (err) {
    next(err);
  }
};

exports.updatePassenger = async (req, res, next) => {
  try {
    const { firstname, lastname, telephone, nationalid, gender } = req.body;
    const [result] = await pool.query(
      'UPDATE Passenger SET firstname = ?, lastname = ?, telephone = ?, nationalid = ?, gender = ? WHERE passengerid = ?',
      [firstname, lastname, telephone, nationalid, gender, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Passenger not found' });
    res.json({ passengerid: Number(req.params.id), firstname, lastname, telephone, nationalid, gender });
  } catch (err) {
    next(err);
  }
};

exports.deletePassenger = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM Passenger WHERE passengerid = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Passenger not found' });
    res.json({ message: 'Passenger deleted' });
  } catch (err) {
    next(err);
  }
};
