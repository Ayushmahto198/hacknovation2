import mongoose from 'mongoose';

const bloodPressureSchema = new mongoose.Schema(
  {
    date: { type: Date, default: Date.now },
    systolic: { type: Number },
    diastolic: { type: Number },
    note: { type: String, trim: true }
  },
  { _id: false }
);

const sugarSchema = new mongoose.Schema(
  {
    status: { type: String, trim: true },
    lastReading: { type: Number },
    lastReadingDate: { type: Date }
  },
  { _id: false }
);

const emergencyContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    relation: { type: String, trim: true },
    phone: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const reportSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    fileName: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const patientSchema = new mongoose.Schema(
  {
    hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true, trim: true },
    bloodGroup: { type: String, required: true, trim: true },
    bloodPressureHistory: { type: [bloodPressureSchema], default: [] },
    sugarLevel: { type: sugarSchema, default: {} },
    allergies: { type: [String], default: [] },
    diseases: { type: [String], default: [] },
    medications: { type: [String], default: [] },
    emergencyContacts: { type: [emergencyContactSchema], default: [] },
    reports: { type: [reportSchema], default: [] },
    qrCodeUrl: { type: String },
    publicId: { type: String, unique: true, index: true }
  },
  { timestamps: true }
);

export default mongoose.model('Patient', patientSchema);
