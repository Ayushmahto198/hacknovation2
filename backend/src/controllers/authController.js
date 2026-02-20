import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (user) => {
  return jwt.sign(
    { role: user.role, hospitalId: user.hospitalId },
    process.env.JWT_SECRET,
    { subject: user._id.toString(), expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Account disabled' });
    }

    const token = signToken(user);
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        hospitalId: user.hospitalId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res) => {
  res.json({ user: req.user });
};

export const seedSuperAdmin = async (req, res, next) => {
  try {
    const { name, email, password, secret } = req.body;

    if (process.env.ALLOW_SUPER_ADMIN_CREATE !== 'true') {
      return res.status(403).json({ message: 'Super admin seed is disabled' });
    }

    if (!process.env.SUPER_ADMIN_SEED_SECRET || secret !== process.env.SUPER_ADMIN_SEED_SECRET) {
      return res.status(403).json({ message: 'Invalid seed secret' });
    }

    const passwordHash = await User.hashPassword(password);
    const normalizedEmail = email.toLowerCase();
    const existing = await User.findOne({ role: 'super_admin' });

    if (existing) {
      existing.name = name;
      existing.email = normalizedEmail;
      existing.passwordHash = passwordHash;
      existing.isActive = true;
      await existing.save();

      return res.status(200).json({
        id: existing._id,
        name: existing.name,
        email: existing.email,
        role: existing.role,
        updated: true
      });
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      passwordHash,
      role: 'super_admin'
    });

    res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      updated: false
    });
  } catch (error) {
    next(error);
  }
};
