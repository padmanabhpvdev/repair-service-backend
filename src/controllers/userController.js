const bcrypt = require('bcryptjs');
const db = require('../config/database');

exports.getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute(
      'SELECT id, name, email, phone, role, active, createdAt, updatedAt FROM users ORDER BY createdAt DESC'
    );
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const [users] = await db.execute(
      'SELECT id, name, email, phone, role, active FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const userId = req.user.id;

    // Handle null phone
    const phoneValue = phone || null;

    // Update user
    await db.execute(
      'UPDATE users SET name = ?, phone = ?, updatedAt = NOW() WHERE id = ?',
      [name, phoneValue, userId]
    );

    // Get updated user
    const [updatedUsers] = await db.execute(
      'SELECT id, name, email, phone, role, active FROM users WHERE id = ?',
      [userId]
    );

    res.json({
      message: 'Profile updated successfully',
      user: updatedUsers[0]
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const [users] = await db.execute(
      'SELECT id, name, email, phone, role, active, createdAt FROM users WHERE id = ?',
      [id]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(users[0]);
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { active } = req.body;

    // Validate active is boolean
    const activeValue = (active === true || active === 'true' || active === 1) ? 1 : 0;

    const [result] = await db.execute(
      'UPDATE users SET active = ?, updatedAt = NOW() WHERE id = ?',
      [activeValue, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ 
      message: 'User status updated successfully',
      active: activeValue === 1
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ error: 'Failed to update user status' });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['customer', 'admin', 'staff'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role. Must be customer, admin, or staff' });
    }

    const [result] = await db.execute(
      'UPDATE users SET role = ?, updatedAt = NOW() WHERE id = ?',
      [role, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ 
      message: 'User role updated successfully',
      role: role
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
};