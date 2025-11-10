import express from 'express';
import { fetchFlights } from '../controllers/flightController.js';

const router = express.Router();

router.get('/', fetchFlights);

export default router;
