const mongoose = require('mongoose');

const plantSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  waterRequirement: {
    type: String,
    required: true,
  },
  growthPeriod: {
    type: String,
    required: true,
  },
  optimalTemperature: {
    type: Number,
    required: true,
  },
  optimalHumidity: {
    type: Number,
    required: true,
  }
}, { timestamps: true });

const Plant = mongoose.model('Plant', plantSchema);
module.exports = Plant;
