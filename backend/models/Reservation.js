// Placeholder Reservation model schema
// Define fields and validations later

import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    table: { type: mongoose.Schema.Types.ObjectId, ref: 'Table' },
    date: { type: Date },
    timeSlot: { type: String },
    guests: { type: Number },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
  },
  { timestamps: true }
);

const Reservation = mongoose.model('Reservation', reservationSchema);

export default Reservation;

