import { execute, queryAll, queryOne } from '../database/database.js';

export function getAllCustomers(_req, res) {
  const customers = queryAll('SELECT * FROM Customers ORDER BY created_at DESC, id DESC');
  return res.json({ success: true, count: customers.length, customers });
}

export function createCustomer(req, res) {
  const { name, email, phone, city = '', notes = '' } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, message: 'Name, email, and phone are required.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const existing = queryOne('SELECT id FROM Customers WHERE email = ?', [normalizedEmail]);
  if (existing) {
    return res.status(409).json({ success: false, message: 'Customer email already registered.' });
  }

  const result = execute(
    'INSERT INTO Customers (name, email, phone, city, notes) VALUES (?, ?, ?, ?, ?)',
    [name.trim(), normalizedEmail, phone.trim(), city.trim(), notes.trim()]
  );
  const customer = queryOne('SELECT * FROM Customers WHERE id = ?', [result.lastInsertRowid]);
  return res.status(201).json({ success: true, customer });
}

export function updateCustomer(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT * FROM Customers WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Customer not found.' });
  }
  const { name, email, phone, city, notes } = req.body;
  execute(
    'UPDATE Customers SET name = ?, email = ?, phone = ?, city = ?, notes = ? WHERE id = ?',
    [
      name ?? existing.name,
      email ? email.trim().toLowerCase() : existing.email,
      phone ?? existing.phone,
      city ?? existing.city,
      notes ?? existing.notes,
      id,
    ]
  );
  const updated = queryOne('SELECT * FROM Customers WHERE id = ?', [id]);
  return res.json({ success: true, customer: updated });
}

export function deleteCustomer(req, res) {
  const id = Number(req.params.id);
  const existing = queryOne('SELECT id FROM Customers WHERE id = ?', [id]);
  if (!existing) {
    return res.status(404).json({ success: false, message: 'Customer not found.' });
  }
  execute('DELETE FROM Customers WHERE id = ?', [id]);
  return res.json({ success: true, message: 'Customer deleted.' });
}
