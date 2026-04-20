// Placeholder Table model schema
// Define fields and validations later

import mongoose from 'mongoose';

const tableSchema = new mongoose.Schema(
  {
    name: { type: String },
    capacity: { type: Number },
    location: { type: String },
    image: { type: String },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Table = mongoose.model('Table', tableSchema);

export default Table;

