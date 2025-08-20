const Soil = require('../models/soilModel');

// @desc    Create a new Soil
// @route   POST /api/soils
// @access  Public
const createSoil = async (req, res) => {
  try {
    const { soilType, pHLevel, nutrients } = req.body;

    const soil = new Soil({
      soilType,
      pHLevel,
      nutrients,
    });

    const savedSoil = await soil.save();
    res.status(201).json(savedSoil);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get All Soils
// @route   GET /api/soils
// @access  Public
const getSoils = async (req, res) => {
  try {
    const soils = await Soil.find();
    res.status(200).json(soils);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createSoil, getSoils };
