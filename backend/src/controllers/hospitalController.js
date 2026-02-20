import Hospital from '../models/Hospital.js';
import User from '../models/User.js';
import Patient from '../models/Patient.js';

export const listHospitals = async (req, res, next) => {
  try {
    const hospitals = await Hospital.find().sort({ createdAt: -1 });
    res.json({ hospitals });
  } catch (error) {
    next(error);
  }
};

export const getHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }

    const admin = await User.findOne({ hospitalId: hospital._id, role: 'admin' }).select('-passwordHash');
    res.json({ hospital, admin });
  } catch (error) {
    next(error);
  }
};

export const createHospital = async (req, res, next) => {
  try {
    const { name, address, helplineNumber, admin } = req.body;

    const existingAdmin = await User.findOne({ email: admin.email.toLowerCase() });
    if (existingAdmin) {
      return res.status(409).json({ message: 'Admin email already in use' });
    }

    const hospital = await Hospital.create({ name, address, helplineNumber });
    const passwordHash = await User.hashPassword(admin.password);

    const adminUser = await User.create({
      name: admin.name,
      email: admin.email.toLowerCase(),
      passwordHash,
      role: 'admin',
      hospitalId: hospital._id
    });

    res.status(201).json({
      hospital,
      admin: {
        id: adminUser._id,
        name: adminUser.name,
        email: adminUser.email
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }

    res.json({ hospital });
  } catch (error) {
    next(error);
  }
};

export const deleteHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findById(req.params.id);
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }

    await User.deleteMany({ hospitalId: hospital._id });
    await Patient.deleteMany({ hospitalId: hospital._id });
    await hospital.deleteOne();

    res.json({ message: 'Hospital deleted' });
  } catch (error) {
    next(error);
  }
};

export const updateHospitalAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const admin = await User.findOne({ hospitalId: req.params.id, role: 'admin' });

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    if (email && email.toLowerCase() !== admin.email) {
      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return res.status(409).json({ message: 'Email already in use' });
      }
      admin.email = email.toLowerCase();
    }

    if (name) {
      admin.name = name;
    }

    if (password) {
      admin.passwordHash = await User.hashPassword(password);
    }

    await admin.save();

    res.json({
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email
      }
    });
  } catch (error) {
    next(error);
  }
};
