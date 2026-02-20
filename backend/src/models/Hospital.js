import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    helplineNumber: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export default mongoose.model('Hospital', hospitalSchema);
