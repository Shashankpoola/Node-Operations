import express from 'express';
import flightRoutes from './routes/flightRoutes.js';

const app = express();
app.use(express.json());

app.use('/api/flights', flightRoutes);

export default app;