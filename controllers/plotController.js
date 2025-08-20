const Plot = require('../models/plotModel');

// @desc    Create a new Plot
// @route   POST /api/plots
// @access  Public
const createPlot = async (req, res) => {
  try {
    const { location, areaSize, soilType, plantType } = req.body;

    const plot = new Plot({
      location,
      areaSize,
      soilType,
      plantType,
    });

    const savedPlot = await plot.save();
    res.status(201).json(savedPlot);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get All Plots
// @route   GET /api/plots
// @access  Public
const getPlots = async (req, res) => {
  try {
    const plots = await Plot.find().populate('soilType').populate('plantType');
    res.status(200).json(plots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPlot, getPlots };
