const pool = require('../config/db');

exports.getRoutes = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT routecode, origin, destination, distancekm, ticketprice, servicetax FROM Route ORDER BY origin, destination'
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

exports.createRoute = async (req, res, next) => {
  try {
    const { routecode, origin, destination, distancekm, ticketprice, servicetax = 0 } = req.body;
    await pool.query(
      'INSERT INTO Route (routecode, origin, destination, distancekm, ticketprice, servicetax) VALUES (?, ?, ?, ?, ?, ?)',
      [routecode, origin, destination, distancekm, ticketprice, servicetax]
    );
    res.status(201).json({ routecode, origin, destination, distancekm, ticketprice, servicetax });
  } catch (err) {
    next(err);
  }
};

exports.updateRoute = async (req, res, next) => {
  try {
    const { origin, destination, distancekm, ticketprice, servicetax = 0 } = req.body;
    const [result] = await pool.query(
      'UPDATE Route SET origin = ?, destination = ?, distancekm = ?, ticketprice = ?, servicetax = ? WHERE routecode = ?',
      [origin, destination, distancekm, ticketprice, servicetax, req.params.code]
    );
    if (!result.affectedRows) return res.status(404).json({ message: 'Route not found' });
    res.json({ routecode: req.params.code, origin, destination, distancekm, ticketprice, servicetax });
  } catch (err) {
    next(err);
  }
};

exports.deleteRoute = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM Route WHERE routecode = ?', [req.params.code]);
    if (!result.affectedRows) return res.status(404).json({ message: 'Route not found' });
    res.json({ message: 'Route deleted' });
  } catch (err) {
    next(err);
  }
};
