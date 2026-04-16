import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import rideRoutes from './routes/rideRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/ride', rideRoutes);

export default app;