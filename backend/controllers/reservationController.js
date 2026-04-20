import Reservation from '../models/Reservation.js';
import Table from '../models/Table.js';

// @desc    Create new reservation
// @route   POST /api/reservations
// @access  Private
export const createReservation = async (req, res) => {
  const { table, date, timeSlot, guests } = req.body;

  try {
    // Check if table exists
    const tableExists = await Table.findById(table);
    if (!tableExists) {
      return res.status(404).json({ message: 'Table not found' });
    }

    // Check if table is already reserved for this date and timeSlot
    const existingReservation = await Reservation.findOne({
      table,
      date,
      timeSlot,
      status: { $ne: 'cancelled' }
    });

    if (existingReservation) {
      return res.status(400).json({ message: 'Table is already reserved for this time slot' });
    }

    const reservation = new Reservation({
      user: req.user._id,
      table,
      date,
      timeSlot,
      guests,
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user reservations
// @route   GET /api/reservations/myreservations
// @access  Private
export const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user._id }).populate('table');
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
export const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({}).populate('user', 'name email').populate('table');
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin
export const updateReservationStatus = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      console.log('User from token:', req.user._id);
      console.log('User from reservation:', reservation.user);
      
      // Check if user is owner or admin
      if (reservation.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        console.log('Authorization failed');
        return res.status(401).json({ message: 'Not authorized to update this reservation' });
      }

      reservation.status = req.body.status || reservation.status;
      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete reservation
// @route   DELETE /api/reservations/:id
// @access  Private
export const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      if (reservation.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized to delete this reservation' });
      }

      await Reservation.deleteOne({ _id: req.params.id });
      res.json({ message: 'Reservation removed' });
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
