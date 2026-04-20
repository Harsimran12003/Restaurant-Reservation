import express from 'express';
import { 
  createReservation, 
  getReservations, 
  getMyReservations,
  updateReservationStatus,
  deleteReservation
} from '../controllers/reservationController.js';
console.log('--- Reservation Routes Loaded ---');
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/reservations (Admin only)
router.get('/', protect, admin, getReservations);

// POST /api/reservations (Private)
router.post('/', protect, createReservation);

// GET /api/reservations/myreservations (Private)
router.get('/myreservations', protect, getMyReservations);

// PUT /api/reservations/:id/status (Private)
router.put('/:id/status', protect, updateReservationStatus);

// DELETE /api/reservations/:id (Private)
router.delete('/:id', protect, deleteReservation);

export default router;
