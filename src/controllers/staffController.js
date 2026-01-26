const bcrypt = require('bcryptjs');
const db = require('../config/database');

exports.getAllStaff = async (req, res) => {
  try {
    const [staff] = await db.execute(
      'SELECT id, name, email, phone, active, createdAt FROM users WHERE role = "staff" ORDER BY name'
    );
    res.json(staff);
  } catch (error) {
    console.error('Get all staff error:', error);
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
};

exports.createStaff = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user exists
    const [existingUser] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new staff
    const [result] = await db.execute(
      'INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone, hashedPassword, 'staff']
    );

    res.status(201).json({
      message: 'Staff member created successfully',
      staff: {
        id: result.insertId,
        name,
        email,
        phone,
        role: 'staff'
      }
    });
  } catch (error) {
    console.error('Create staff error:', error);
    res.status(500).json({ error: 'Failed to create staff' });
  }
};

exports.getStaffById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [staff] = await db.execute(
      'SELECT id, name, email, phone, active, createdAt FROM users WHERE id = ? AND role = "staff"',
      [id]
    );

    if (staff.length === 0) {
      return res.status(404).json({ error: 'Staff not found' });
    }

    res.json(staff[0]);
  } catch (error) {
    console.error('Get staff by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
};

exports.updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, active } = req.body;

    // Update staff
    await db.execute(
      'UPDATE users SET name = ?, email = ?, phone = ?, active = ?, updatedAt = NOW() WHERE id = ? AND role = "staff"',
      [name, email, phone, active, id]
    );

    res.json({ message: 'Staff updated successfully' });
  } catch (error) {
    console.error('Update staff error:', error);
    res.status(500).json({ error: 'Failed to update staff' });
  }
};