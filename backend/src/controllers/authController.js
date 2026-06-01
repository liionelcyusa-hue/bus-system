const bcrypt = require('bcryptjs');
const pool = require('../config/db');

exports.register = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const passwordhash = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO UserAccount (username, passwordhash) VALUES (?, ?)',
      [username.trim(), passwordhash]
    );

    req.session.user = { userid: result.insertId, username: username.trim() };
    res.status(201).json({ user: req.session.user });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Username already exists' });
    }
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const [rows] = await pool.query(
      'SELECT userid, username, passwordhash FROM UserAccount WHERE username = ?',
      [username]
    );

    if (!rows.length || !(await bcrypt.compare(password, rows[0].passwordhash))) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    req.session.user = { userid: rows[0].userid, username: rows[0].username };
    res.json({ user: req.session.user });
  } catch (err) {
    next(err);
  }
};

exports.me = (req, res) => {
  res.json({ user: req.session.user || null });
};

exports.logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('kigali.sid');
    res.json({ message: 'Logged out successfully' });
  });
};
