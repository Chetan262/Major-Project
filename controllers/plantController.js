const Plant = require('../models/plantModel');

// @desc    Create a new Plant
// @route   POST /api/plants
// @access  Public
const createPlant = async (req, res) => {
  try {
    const { name, waterRequirement, growthPeriod, optimalTemperature, optimalHumidity } = req.body;

    const plant = new Plant({
      name,
      waterRequirement,
      growthPeriod,
      optimalTemperature,
      optimalHumidity,
    });

    const savedPlant = await plant.save();
    res.status(201).json(savedPlant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get All Plants
// @route   GET /api/plants
// @access  Public
const getPlants = async (req, res) => {
  try {
    const plants = await Plant.find();
    res.status(200).json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPlant, getPlants };
