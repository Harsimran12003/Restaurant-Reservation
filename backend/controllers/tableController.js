import Table from '../models/Table.js';

// @desc    Get all tables
// @route   GET /api/tables
// @access  Public
export const getTables = async (req, res) => {
  try {
    const tables = await Table.find({});
    res.json(tables);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a table
// @route   POST /api/tables
// @access  Private/Admin
export const createTable = async (req, res) => {
  const { name, capacity, location } = req.body;

  try {
    const table = new Table({
      name,
      capacity,
      location,
    });

    const savedTable = await table.save();
    res.status(201).json(savedTable);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get table by ID
// @route   GET /api/tables/:id
// @access  Public
export const getTableById = async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (table) {
      res.json(table);
    } else {
      res.status(404).json({ message: 'Table not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
