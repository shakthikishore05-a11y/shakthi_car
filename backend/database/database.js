import fs from 'fs';
import path from 'path';
import initSqlJs from 'sql.js';
import bcrypt from 'bcryptjs';
import { config } from '../config/env.js';

let SQL = null;
let db = null;

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export function saveDatabase() {
  if (!db) return;
  ensureDir(config.dbPath);
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(config.dbPath, buffer);
}

export function queryAll(sql, params = []) {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject());
  }
  stmt.free();
  return rows;
}

export function queryOne(sql, params = []) {
  const rows = queryAll(sql, params);
  return rows.length > 0 ? rows[0] : null;
}

export function execute(sql, params = [], persist = true) {
  db.run(sql, params);
  const lastIdRow = queryOne('SELECT last_insert_rowid() AS id');
  const changesRow = queryOne('SELECT changes() AS changes');
  if (persist) {
    saveDatabase();
  }
  return {
    lastInsertRowid: lastIdRow ? lastIdRow.id : null,
    changes: changesRow ? changesRow.changes : 0,
  };
}

function createTables() {
  db.run(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS Admin (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      brand TEXT NOT NULL,
      model TEXT NOT NULL,
      year INTEGER NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('new', 'used', 'electric')),
      price REAL NOT NULL,
      fuel_type TEXT NOT NULL,
      transmission TEXT NOT NULL,
      mileage TEXT NOT NULL,
      engine TEXT NOT NULL,
      horsepower TEXT NOT NULL,
      top_speed TEXT NOT NULL,
      acceleration TEXT NOT NULL,
      seating_capacity INTEGER DEFAULT 5,
      color TEXT DEFAULT 'Obsidian Black',
      description TEXT NOT NULL,
      features TEXT NOT NULL DEFAULT '[]',
      image_url TEXT NOT NULL,
      gallery TEXT NOT NULL DEFAULT '[]',
      featured INTEGER DEFAULT 0,
      stock_status TEXT DEFAULT 'Available',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      city TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS Bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      car_id INTEGER,
      customer_id INTEGER,
      customer_name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT NOT NULL,
      car_model TEXT NOT NULL,
      preferred_date TEXT NOT NULL,
      preferred_time TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'completed', 'cancelled')),
      notes TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (car_id) REFERENCES Cars(id) ON DELETE SET NULL,
      FOREIGN KEY (customer_id) REFERENCES Customers(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS Enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      car_id INTEGER,
      customer_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      subject TEXT DEFAULT 'Showroom Enquiry',
      message TEXT NOT NULL,
      car_model TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new', 'contacted', 'resolved')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (car_id) REFERENCES Cars(id) ON DELETE SET NULL,
      FOREIGN KEY (customer_id) REFERENCES Customers(id) ON DELETE SET NULL
    );
  `);
}

function seedInitialData() {
  const adminCount = queryOne('SELECT COUNT(*) AS count FROM Admin');
  if (!adminCount || adminCount.count === 0) {
    const passwordHash = bcrypt.hashSync('Admin@123', 10);
    execute(
      'INSERT INTO Admin (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      ['Vikram Malhotra', 'admin@apexmotors.com', passwordHash, 'superadmin'],
      false
    );
  }

  const carCount = queryOne('SELECT COUNT(*) AS count FROM Cars');
  if (!carCount || carCount.count === 0) {
    const initialCars = [
      {
        brand: 'BMW',
        model: 'M4 Competition Coupe',
        year: 2026,
        category: 'new',
        price: 15300000,
        fuel_type: 'Petrol',
        transmission: '8-Speed M Steptronic',
        mileage: '9.8 km/l',
        engine: '3.0L M TwinPower Turbo Inline-6',
        horsepower: '523 HP',
        top_speed: '290 km/h',
        acceleration: '3.5s (0-100 km/h)',
        seating_capacity: 4,
        color: 'Sapphire Black Metallic',
        description:
          'Engineered at the Nürburgring and sculpted for the boulevard, the 2026 BMW M4 Competition blends track-calibrated M xDrive precision with Merino leather craftsmanship.',
        features: JSON.stringify([
          'M Carbon Bucket Seats',
          'Harman Kardon Surround Sound',
          'Adaptive M Suspension',
          'BMW Curved Display iDrive 8.5',
          'Carbon Fiber Roof & Diffuser',
          'Laserlight Headlamps',
        ]),
        image_url: '/images/bmw-m4.jpg',
        gallery: JSON.stringify(['/images/bmw-m4.jpg', '/images/mercedes-amg.jpg']),
        featured: 1,
        stock_status: 'Available',
      },
      {
        brand: 'Mercedes-Benz',
        model: 'AMG GT 63 S 4MATIC+',
        year: 2026,
        category: 'new',
        price: 33000000,
        fuel_type: 'Petrol',
        transmission: '9-Speed AMG SPEEDSHIFT MCT',
        mileage: '8.2 km/l',
        engine: '4.0L Handcrafted V8 Biturbo',
        horsepower: '630 HP',
        top_speed: '315 km/h',
        acceleration: '3.2s (0-100 km/h)',
        seating_capacity: 4,
        color: 'Obsidian Black & Crimson Calipers',
        description:
          'Hand-built under the "One Man, One Engine" philosophy in Affalterbach, the AMG GT 63 S delivers ferocious V8 authority paired with executive grand touring comfort.',
        features: JSON.stringify([
          'AMG Active Ride Control',
          'Burmester High-End 3D Audio',
          'Nappa Leather Performance Cabin',
          'Active Rear-Axle Steering',
          'MBUX Hyperscreen Telemetry',
          'AMG Ceramic Composite Brakes',
        ]),
        image_url: '/images/mercedes-amg.jpg',
        gallery: JSON.stringify(['/images/mercedes-amg.jpg', '/images/bmw-m4.jpg']),
        featured: 1,
        stock_status: 'Available',
      },
      {
        brand: 'Audi',
        model: 'RS e-tron GT Performance',
        year: 2026,
        category: 'electric',
        price: 19500000,
        fuel_type: 'Electric',
        transmission: '2-Speed Dual-Motor AWD',
        mileage: '485 km / charge',
        engine: 'Dual Synchronous Electric Motors (105 kWh)',
        horsepower: '912 HP',
        top_speed: '250 km/h',
        acceleration: '2.5s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Mythos Black',
        description:
          'Pure electric gran turismo sculpture. With 800-volt ultra-fast charging and quattro torque vectoring, the RS e-tron GT Performance redefines silent velocity.',
        features: JSON.stringify([
          '800V 320 kW Fast Charging',
          'Carbon Ceramic Braking System',
          'Bang & Olufsen 3D Sound',
          'Matrix LED with Audi Laser Light',
          'Adaptive Air Suspension',
          'Panoramic Electrochromic Glass Roof',
        ]),
        image_url: '/images/hyundai-ioniq5.jpg',
        gallery: JSON.stringify(['/images/hyundai-ioniq5.jpg', '/images/mercedes-amg.jpg']),
        featured: 1,
        stock_status: 'Available',
      },
      {
        brand: 'Toyota',
        model: 'Vellfire Executive Lounge',
        year: 2025,
        category: 'new',
        price: 13200000,
        fuel_type: 'Hybrid',
        transmission: 'e-CVT Automatic',
        mileage: '19.2 km/l',
        engine: '2.5L Self-Charging Strong Hybrid',
        horsepower: '193 HP',
        top_speed: '180 km/h',
        acceleration: '9.1s (0-100 km/h)',
        seating_capacity: 7,
        color: 'Pearl Platinum White',
        description:
          'Private-jet serenity on four wheels. Toyota Vellfire Executive Lounge offers Ottoman captain seats with massage, fold-out tables, and whisper-quiet hybrid refinement.',
        features: JSON.stringify([
          'Power Ottoman Captain Chairs',
          '15-Speaker JBL Audio',
          'Dual Sunroof & Mood Lighting',
          'Toyota Safety Sense ADAS',
          '14-inch Rear Entertainment Display',
          'Acoustic Laminated Glass',
        ]),
        image_url: '/images/mahindra-xuv700.jpg',
        gallery: JSON.stringify(['/images/mahindra-xuv700.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'Hyundai',
        model: 'IONIQ 5 N AWD',
        year: 2026,
        category: 'electric',
        price: 4650000,
        fuel_type: 'Electric',
        transmission: 'N e-Shift Dual Motor',
        mileage: '631 km / charge',
        engine: '84 kWh High-Voltage Battery Dual Motor',
        horsepower: '641 HP',
        top_speed: '260 km/h',
        acceleration: '3.4s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Abyss Black Pearl',
        description:
          'World Performance Car of the Year winner combining futuristic parametric pixel aesthetics with simulated 8-speed N e-Shift tactile driving thrills.',
        features: JSON.stringify([
          'N Grin Boost Overboost Mode',
          'Vehicle-to-Load (V2L) Power Supply',
          'Bose 8-Speaker Premium Sound',
          'Level 2 SmartSense ADAS',
          '800V 10-80% in 18 Mins',
          'Relaxation Comfort Front Seats',
        ]),
        image_url: '/images/hyundai-ioniq5.jpg',
        gallery: JSON.stringify(['/images/hyundai-ioniq5.jpg']),
        featured: 1,
        stock_status: 'Available',
      },
      {
        brand: 'Kia',
        model: 'EV6 GT Line AWD',
        year: 2025,
        category: 'electric',
        price: 6595000,
        fuel_type: 'Electric',
        transmission: 'Single-Speed Reduction Gear AWD',
        mileage: '708 km / charge',
        engine: '77.4 kWh Lithium-Ion Dual Motor',
        horsepower: '325 HP',
        top_speed: '192 km/h',
        acceleration: '5.2s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Runway Red',
        description:
          'Bold crossover proportions meet effortless long-distance electric grand touring with over 700 km certified range and an augmented-reality head-up display.',
        features: JSON.stringify([
          'AR Head-Up Display',
          'Meridian 14-Speaker Audio',
          'Dual 12.3-inch Panoramic Screens',
          'Remote Smart Parking Assist',
          'Vegan Suede Sport Seats',
          '800V Ultra-Fast Charging',
        ]),
        image_url: '/images/honda-city.jpg',
        gallery: JSON.stringify(['/images/honda-city.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'Tata',
        model: 'Curvv.ev Empowered+ A',
        year: 2025,
        category: 'electric',
        price: 2199000,
        fuel_type: 'Electric',
        transmission: 'Automatic Single-Speed',
        mileage: '585 km / charge',
        engine: '55 kWh Ziptron Liquid-Cooled Motor',
        horsepower: '165 HP',
        top_speed: '160 km/h',
        acceleration: '8.6s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Pristine White',
        description:
          'India’s sleek coupe-SUV silhouette engineered on the acti.ev architecture, delivering 5-star safety, ventilated seats, and panoramic skyview luxury.',
        features: JSON.stringify([
          '12.3-inch Harman Cinematic Touchscreen',
          'JBL 9-Speaker Subwoofer System',
          'Level 2 ADAS Suite (20 Features)',
          'Voice-Assisted Panoramic Sunroof',
          'Flush Illuminated Door Handles',
          '360-Degree Blind View Monitor',
        ]),
        image_url: '/images/mahindra-xuv700.jpg',
        gallery: JSON.stringify(['/images/mahindra-xuv700.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'Mahindra',
        model: 'XUV700 AX7 Luxury Pack',
        year: 2025,
        category: 'new',
        price: 2549000,
        fuel_type: 'Diesel',
        transmission: '6-Speed Torque Converter AT',
        mileage: '16.5 km/l',
        engine: '2.2L mHawk Turbo Diesel AWD',
        horsepower: '182 HP',
        top_speed: '200 km/h',
        acceleration: '9.5s (0-100 km/h)',
        seating_capacity: 7,
        color: 'Everest White',
        description:
          'Commanding flagship SUV built with AdrenoX intelligence, Sony 3D spatial sound, and genuine all-wheel-drive confidence across every terrain.',
        features: JSON.stringify([
          'Sony 12-Speaker 3D Sound',
          'Skyroof Panoramic Sunroof',
          'Dual 10.25-inch HD Superscreens',
          'Adaptive Cruise & Lane Keep',
          'Memory Electric Driver Seat',
          'Smart Door Handles',
        ]),
        image_url: '/images/mahindra-xuv700.jpg',
        gallery: JSON.stringify(['/images/mahindra-xuv700.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'Honda',
        model: 'City e:HEV ZX Hybrid',
        year: 2025,
        category: 'new',
        price: 2055000,
        fuel_type: 'Hybrid',
        transmission: 'e-CVT Automatic',
        mileage: '27.1 km/l',
        engine: '1.5L Atkinson Cycle i-MMD Hybrid',
        horsepower: '126 HP',
        top_speed: '176 km/h',
        acceleration: '9.8s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Radiant Red Metallic',
        description:
          'Timeless sedan poise amplified by Honda Sensing ADAS and dual-motor self-charging hybrid efficiency achieving class-leading fuel economy.',
        features: JSON.stringify([
          'Honda Sensing Collision Mitigation',
          'LaneWatch Blind Spot Camera',
          'Electric Sunroof & Ambient Lighting',
          'Wireless Apple CarPlay & Android Auto',
          'Electronic Parking Brake with Hold',
          '6 Airbags & 5-Star Integrity',
        ]),
        image_url: '/images/honda-city.jpg',
        gallery: JSON.stringify(['/images/honda-city.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'BMW',
        model: '530i M Sport (Certified Pre-Owned)',
        year: 2023,
        category: 'used',
        price: 5450000,
        fuel_type: 'Petrol',
        transmission: '8-Speed Steptronic Sport',
        mileage: '14.8 km/l (18,400 km driven)',
        engine: '2.0L TwinPower Turbo Inline-4',
        horsepower: '252 HP',
        top_speed: '250 km/h',
        acceleration: '6.1s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Alpine White',
        description:
          'APEX Certified 210-point inspected executive sedan with full BMW service history, single-owner provenance, and 24-month extended warranty.',
        features: JSON.stringify([
          '210-Point Certified Inspection',
          'BMW Gesture Control & Live Cockpit',
          '18,400 km Verified Odometer',
          'Adaptive LED Headlights',
          'Dakota Cognac Leather Upholstery',
          '2-Year APEX Platinum Warranty',
        ]),
        image_url: '/images/bmw-530i-used.jpg',
        gallery: JSON.stringify(['/images/bmw-530i-used.jpg']),
        featured: 1,
        stock_status: 'Available',
      },
      {
        brand: 'Mercedes-Benz',
        model: 'GLC 300 4MATIC (Certified Pre-Owned)',
        year: 2023,
        category: 'used',
        price: 5990000,
        fuel_type: 'Petrol',
        transmission: '9G-TRONIC Automatic',
        mileage: '13.5 km/l (21,200 km driven)',
        engine: '2.0L Turbo Mild-Hybrid',
        horsepower: '258 HP',
        top_speed: '240 km/h',
        acceleration: '6.2s (0-100 km/h)',
        seating_capacity: 5,
        color: 'Selenite Obsidian Grey',
        description:
          'Immaculate pre-owned luxury SUV verified by master technicians, complete with panoramic sunroof, 360-degree camera, and spotless service dossier.',
        features: JSON.stringify([
          'Single-Owner Showroom Maintained',
          'Panoramic Sliding Sunroof',
          '64-Color Ambient Lighting',
          'MBUX Voice Assistant',
          '21,200 km Verified Mileage',
          'Zero-Depreciation Insurance Ready',
        ]),
        image_url: '/images/bmw-530i-used.jpg',
        gallery: JSON.stringify(['/images/bmw-530i-used.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
      {
        brand: 'Audi',
        model: 'Q7 Technology Quattro (Certified)',
        year: 2022,
        category: 'used',
        price: 6850000,
        fuel_type: 'Petrol',
        transmission: '8-Speed Tiptronic AWD',
        mileage: '11.2 km/l (26,500 km driven)',
        engine: '3.0L V6 TFSI Mild-Hybrid',
        horsepower: '340 HP',
        top_speed: '250 km/h',
        acceleration: '5.9s (0-100 km/h)',
        seating_capacity: 7,
        color: 'Glacier White Metallic',
        description:
          'Flagship 7-seater quattro SUV with adaptive air suspension, virtual cockpit plus, and full Audi approved service history.',
        features: JSON.stringify([
          '7-Seater Cricket Leather Interior',
          'Adaptive Air Suspension',
          'Bang & Olufsen 19-Speaker Audio',
          '4-Zone Deluxe Climate Control',
          '26,500 km Verified Odometer',
          'APEX Certified Guarantee',
        ]),
        image_url: '/images/mahindra-xuv700.jpg',
        gallery: JSON.stringify(['/images/mahindra-xuv700.jpg']),
        featured: 0,
        stock_status: 'Available',
      },
    ];

    for (const car of initialCars) {
      execute(
        `INSERT INTO Cars (
          brand, model, year, category, price, fuel_type, transmission, mileage,
          engine, horsepower, top_speed, acceleration, seating_capacity, color,
          description, features, image_url, gallery, featured, stock_status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          car.brand,
          car.model,
          car.year,
          car.category,
          car.price,
          car.fuel_type,
          car.transmission,
          car.mileage,
          car.engine,
          car.horsepower,
          car.top_speed,
          car.acceleration,
          car.seating_capacity,
          car.color,
          car.description,
          car.features,
          car.image_url,
          car.gallery,
          car.featured,
          car.stock_status,
        ],
        false
      );
    }
  }

  const customerCount = queryOne('SELECT COUNT(*) AS count FROM Customers');
  if (!customerCount || customerCount.count === 0) {
    execute(
      'INSERT INTO Customers (name, email, phone, city, notes) VALUES (?, ?, ?, ?, ?)',
      [
        'Aarav Singhania',
        'aarav.singhania@example.com',
        '+91 98201 44510',
        'Mumbai',
        'Interested in BMW M4 Competition private viewing',
      ],
      false
    );
    execute(
      'INSERT INTO Customers (name, email, phone, city, notes) VALUES (?, ?, ?, ?, ?)',
      [
        'Meera Krishnan',
        'meera.k@example.com',
        '+91 98450 77321',
        'Bengaluru',
        'Looking for EV flagship comparison (Audi RS e-tron GT vs IONIQ 5 N)',
      ],
      false
    );
  }

  const bookingCount = queryOne('SELECT COUNT(*) AS count FROM Bookings');
  if (!bookingCount || bookingCount.count === 0) {
    execute(
      `INSERT INTO Bookings (car_id, customer_id, customer_name, mobile, email, car_model, preferred_date, preferred_time, status, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        1,
        1,
        'Aarav Singhania',
        '+91 98201 44510',
        'aarav.singhania@example.com',
        'BMW M4 Competition Coupe',
        '2026-12-20',
        '11:00 AM',
        'confirmed',
        'VIP track-mode briefing requested',
      ],
      false
    );
  }

  const enquiryCount = queryOne('SELECT COUNT(*) AS count FROM Enquiries');
  if (!enquiryCount || enquiryCount.count === 0) {
    execute(
      `INSERT INTO Enquiries (car_id, customer_id, name, email, phone, subject, message, car_model, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        3,
        2,
        'Meera Krishnan',
        'meera.k@example.com',
        '+91 98450 77321',
        'Corporate Lease & Charging Wallbox Enquiry',
        'Please share corporate lease terms and home 22kW charger installation timelines for the Audi RS e-tron GT Performance.',
        'Audi RS e-tron GT Performance',
        'new',
      ],
      false
    );
  }

  saveDatabase();
}

export async function initDatabase() {
  if (db) return db;

  SQL = await initSqlJs();
  ensureDir(config.dbPath);

  if (fs.existsSync(config.dbPath)) {
    const fileBuffer = fs.readFileSync(config.dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  createTables();
  seedInitialData();
  return db;
}

export function getDb() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}
