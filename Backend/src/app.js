import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';

import rideRoutes from './routes/rideRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/ride', rideRoutes);

export default app;