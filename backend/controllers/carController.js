import { execute, queryAll, queryOne } from '../database/database.js';

function formatCar(row) {
  if (!row) return null;
  let features = [];
  let gallery = [];
  try {
    features = JSON.parse(row.features || '[]');
  } catch {
    features = [];
  }
  try {
    gallery = JSON.parse(row.gallery || '[]');
  } catch {
    gallery = [];
  }
  return {
    ...row,
    features,
    gallery,
    featured: Boolean(row.featured),
  };
}

export function getAllCars(req, res) {
  const { category, brand, fuel, search, featured, minPrice, maxPrice, sort } = req.query;

  const conditions = [];
  const params = [];

  if (category && category !== 'all') {
    conditions.push('LOWER(category) = ?');
    params.push(String(category).toLowerCase());
  }
  if (brand && brand !== 'all') {
    conditions.push('LOWER(brand) = ?');
    params.push(String(brand).toLowerCase());
  }
  if (fuel && fuel !== 'all') {
    conditions.push('LOWER(fuel_type) = ?');
    params.push(String(fuel).toLowerCase());
  }
  if (featured === 'true' || featured === '1') {
    conditions.push('featured = 1');
  }
  if (minPrice) {
    conditions.push('price >= ?');
    params.push(Number(minPrice));
  }
  if (maxPrice) {
    conditions.push('price <= ?');
    params.push(Number(maxPrice));
  }
  if (search) {
    const term = `%${String(search).trim().toLowerCase()}%`;
    conditions.push('(LOWER(brand) LIKE ? OR LOWER(model) LIKE ? OR LOWER(fuel_type) LIKE ? OR LOWER(description) LIKE ?)');
    params.push(term, term, term, term);
  }

  let orderBy = 'ORDER BY featured DESC, year DESC, id ASC';
  if (sort === 'price_asc') orderBy = 'ORDER BY price ASC';
  else if (sort === 'price_desc') orderBy = 'ORDER BY price DESC';
  else if (sort === 'year_desc') orderBy = 'ORDER BY year DESC';

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = queryAll(`SELECT * FROM Cars ${whereClause} ${orderBy}`, params);
  return res.json({ success: true, count: rows.length, cars: rows.map(formatCar) });
}

export function getCarById(req, res) {
  const id = Number(req.params.id);
  const car = queryOne('SELECT * FROM Cars WHERE id = ?', [id]);
  if (!car) {
    return res.status(404).json({ success: false, message: 'Vehicle not found.' });
  }
  return res.json({ success: true, car: formatCar(car) });
}

export function createCar(req, res) {
  const {
    brand,
    model,
    year,
    category = 'new',
    price,
    fuel_type,
    transmission,
    mileage,
    engine = '2.0L Turbocharged',
    horsepower = '250 HP',
    top_speed = '240 km/h',
    acceleration = '6.2s (0-100 km/h)',
    seating_capacity = 5,
    color = 'Obsidian Black',
    description = 'Luxury showroom curated vehicle.',
    features = [],
    image_url,
    gallery = [],
    featured = false,
    stock_status = 'Available',
  } = req.body;

  if (!brand || !model || !year || !price || !fuel_type || !transmission || !mileage) {
    return res.status(400).json({
      success: false,
      message: 'Brand, model, year, price, fuel_type, transmission, and mileage are required.',
    });
  }

  const uploadedPath = req.file ? `/uploads/${req.file.filename}` : null;
  const resolvedImageUrl = uploadedPath || image_url || '/images/mercedes-amg.jpg';
  const parsedFeatures = Array.isArray(features)
    ? features
    : typeof features === 'string' && features.trim().startsWith('[')
    ? JSON.parse(features)
    : typeof features === 'string' && features.trim()
    ? features.split(',').map((item) => item.trim())
    : [];

  const parsedGallery = Array.isArray(gallery) && gallery.length > 0 ? gallery : [resolvedImageUrl];

  const result = execute(
    `INSERT INTO Cars (
      brand, model, year, category, price, fuel_type, transmission, mileage,
      engine, horsepower, top_speed, acceleration, seating_capacity, color,
      description, features, image_url, gallery, featured, stock_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      brand.trim(),
      model.trim(),
      Number(year),
      category,
      Number(price),
      fuel_type,
      transmission,
      mileage,
      engine,
      horsepower,
      top_speed,
      acceleration,
      Number(seating_capacity),
      color,
      description,
      JSON.stringify(parsedFeatures),
      resolvedImageUrl,
      JSON.stringify(parsedGallery),
      featured === true || featured === 'true' || featured === 1 ? 1 : 0,
      stock_status,
    ]
  );

  const created = queryOne('SELECT * FROM Cars WHERE id = ?', [result.lastInsertRowid]);
  return res.status(201).json({
    success: true,
    message: 'Vehicle added to showroom catalog.',
    car: formatCar(created),
  });
}

export function updateCar(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT * FROM Cars WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Vehicle not found.' });
  }

  const uploadedPath = req.file ? `/uploads/${req.file.filename}` : null;
  const payload = req.body;

  const featuresValue =
    payload.features !== undefined
      ? JSON.stringify(
          Array.isArray(payload.features)
            ? payload.features
            : String(payload.features)
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean)
        )
      : existing.features;

  const featuredValue =
    payload.featured !== undefined
      ? payload.featured === true || payload.featured === 'true' || payload.featured === 1
        ? 1
        : 0
      : existing.featured;

  execute(
    `UPDATE Cars SET
      brand = ?, model = ?, year = ?, category = ?, price = ?, fuel_type = ?,
      transmission = ?, mileage = ?, engine = ?, horsepower = ?, top_speed = ?,
      acceleration = ?, seating_capacity = ?, color = ?, description = ?,
      features = ?, image_url = ?, featured = ?, stock_status = ?
    WHERE id = ?`,
    [
      payload.brand ?? existing.brand,
      payload.model ?? existing.model,
      payload.year !== undefined ? Number(payload.year) : existing.year,
      payload.category ?? existing.category,
      payload.price !== undefined ? Number(payload.price) : existing.price,
      payload.fuel_type ?? existing.fuel_type,
      payload.transmission ?? existing.transmission,
      payload.mileage ?? existing.mileage,
      payload.engine ?? existing.engine,
      payload.horsepower ?? existing.horsepower,
      payload.top_speed ?? existing.top_speed,
      payload.acceleration ?? existing.acceleration,
      payload.seating_capacity !== undefined
        ? Number(payload.seating_capacity)
        : existing.seating_capacity,
      payload.color ?? existing.color,
      payload.description ?? existing.description,
      featuresValue,
      uploadedPath || payload.image_url || existing.image_url,
      featuredValue,
      payload.stock_status ?? existing.stock_status,
      id,
    ]
  );

  const updated = queryOne('SELECT * FROM Cars WHERE id = ?', [id]);
  return res.json({
    success: true,
    message: 'Vehicle updated successfully.',
    car: formatCar(updated),
  });
}

export function deleteCar(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT id FROM Cars WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Vehicle not found.' });
  }
  execute('DELETE FROM Cars WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Vehicle deleted successfully.' });
}
