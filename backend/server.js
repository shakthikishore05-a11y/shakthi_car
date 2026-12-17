import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/env.js';
import { initDatabase, queryOne } from './database/database.js';
import authRoutes from './routes/authRoutes.js';
import carRoutes from './routes/carRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import customerRoutes from './routes/customerRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1') ||
        origin.endsWith('.vercel.app') ||
        origin === config.frontendUrl
      ) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(
  '/uploads',
  express.static(config.isVercel ? '/tmp/uploads' : path.resolve(__dirname, 'uploads'))
);

app.get('/api/health', (_req, res) => {
  try {
    const carCount = queryOne('SELECT COUNT(*) AS count FROM Cars');
    const bookingCount = queryOne('SELECT COUNT(*) AS count FROM Bookings');
    const enquiryCount = queryOne('SELECT COUNT(*) AS count FROM Enquiries');
    const customerCount = queryOne('SELECT COUNT(*) AS count FROM Customers');

    res.json({
      success: true,
      status: 'online',
      service: 'APEX MOTORS Car Showroom API',
      database: 'SQLite (sql.js) connected',
      stats: {
        cars: carCount?.count ?? 0,
        bookings: bookingCount?.count ?? 0,
        enquiries: enquiryCount?.count ?? 0,
        customers: customerCount?.count ?? 0,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/customers', customerRoutes);

app.use((err, _req, res, _next) => {
  console.error('API Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

export { app, initDatabase };

if (!config.isVercel) {
  initDatabase()
    .then(() => {
      app.listen(config.port, () => {
        console.log(`APEX MOTORS API running on http://localhost:${config.port}`);
        console.log(`SQLite database persisted at ${config.dbPath}`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize SQLite database:', err);
      process.exit(1);
    });
}
