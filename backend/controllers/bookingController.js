import { execute, queryAll, queryOne } from '../database/database.js';

function upsertCustomer({ name, email, phone }) {
  const normalizedEmail = email.trim().toLowerCase();
  const existing = queryOne('SELECT id FROM Customers WHERE email = ?', [normalizedEmail]);
  if (existing) {
    execute(
      'UPDATE Customers SET name = ?, phone = ? WHERE id = ?',
      [name.trim(), phone.trim(), existing.id],
      false
    );
    return existing.id;
  }
  const result = execute(
    'INSERT INTO Customers (name, email, phone) VALUES (?, ?, ?)',
    [name.trim(), normalizedEmail, phone.trim()],
    false
  );
  return result.lastInsertRowid;
}

export function createBooking(req, res) {
  const {
    car_id = null,
    customer_name,
    mobile,
    email,
    car_model,
    preferred_date,
    preferred_time,
    notes = '',
  } = req.body;

  if (!customer_name || !mobile || !email || !car_model || !preferred_date || !preferred_time) {
    return res.status(400).json({
      success: false,
      message: 'All test drive booking fields are required.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  const customerId = upsertCustomer({ name: customer_name, email, phone: mobile });
  const resolvedCarId = car_id ? Number(car_id) : null;

  const result = execute(
    `INSERT INTO Bookings (
      car_id, customer_id, customer_name, mobile, email, car_model, preferred_date, preferred_time, status, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`,
    [
      resolvedCarId,
      customerId,
      customer_name.trim(),
      mobile.trim(),
      email.trim().toLowerCase(),
      car_model.trim(),
      preferred_date,
      preferred_time,
      notes.trim(),
    ]
  );

  const booking = queryOne('SELECT * FROM Bookings WHERE id = ?', [result.lastInsertRowid]);
  return res.status(201).json({
    success: true,
    message: 'Your VIP test drive has been scheduled. Our concierge will confirm shortly.',
    booking,
  });
}

export function getAllBookings(_req, res) {
  const bookings = queryAll('SELECT * FROM Bookings ORDER BY created_at DESC, id DESC');
  return res.json({ success: true, count: bookings.length, bookings });
}

export function updateBookingStatus(req, res) {
  const id = Number(req.params.id);
  const { status, notes } = req.body;
  const existing = queryOne('SELECT * FROM Bookings WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }

  const allowed = ['pending', 'confirmed', 'completed', 'cancelled'];
  if (status && !allowed.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid booking status.' });
  }

  execute('UPDATE Bookings SET status = ?, notes = ? WHERE id = ?', [
    status ?? existing.status,
    notes ?? existing.notes,
    id,
  ]);
  const updated = queryOne('SELECT * FROM Bookings WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Booking updated.', booking: updated });
}

export function deleteBooking(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT id FROM Bookings WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Booking not found.' });
  }
  execute('DELETE FROM Bookings WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Booking deleted.' });
}
