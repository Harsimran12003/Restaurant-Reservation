import express from 'express';
import { createTable, getTables, getTableById } from '../controllers/tableController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/tables
router.get('/', getTables);

// GET /api/tables/:id
router.get('/:id', getTableById);

// POST /api/tables (Admin only)
router.post('/', protect, admin, createTable);

export default router;
