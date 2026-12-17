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

export function createEnquiry(req, res) {
  const {
    car_id = null,
    name,
    email,
    phone,
    subject = 'Showroom Enquiry',
    message,
    car_model = '',
  } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, phone, and message are required.',
    });
  }

  const customerId = upsertCustomer({ name, email, phone });
  const resolvedCarId = car_id ? Number(car_id) : null;

  const result = execute(
    `INSERT INTO Enquiries (car_id, customer_id, name, email, phone, subject, message, car_model, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
    [
      resolvedCarId,
      customerId,
      name.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      subject.trim(),
      message.trim(),
      car_model.trim(),
    ]
  );

  const enquiry = queryOne('SELECT * FROM Enquiries WHERE id = ?', [result.lastInsertRowid]);
  return res.status(201).json({
    success: true,
    message: 'Thank you for your enquiry. An APEX Motors specialist will contact you shortly.',
    enquiry,
  });
}

export function getAllEnquiries(_req, res) {
  const enquiries = queryAll('SELECT * FROM Enquiries ORDER BY created_at DESC, id DESC');
  return res.json({ success: true, count: enquiries.length, enquiries });
}

export function updateEnquiryStatus(req, res) {
  const id = Number(req.params.id);
  const { status } = req.body;
  const existing = queryOne('SELECT * FROM Enquiries WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Enquiry not found.' });
  }

  const allowed = ['new', 'contacted', 'resolved'];
  if (!allowed.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid enquiry status.' });
  }

  execute('UPDATE Enquiries SET status = ? WHERE id = ?', [status, id]);
  const updated = queryOne('SELECT * FROM Enquiries WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Enquiry status updated.', enquiry: updated });
}

export function deleteEnquiry(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT id FROM Enquiries WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Enquiry not found.' });
  }
  execute('DELETE FROM Enquiries WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Enquiry deleted.' });
}
