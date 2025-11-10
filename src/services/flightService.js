import { pool } from '../config/db.js';

export const getAllFlights = async () => {
  const [rows] = await pool.query('SELECT * FROM flight');
  return rows;
};
