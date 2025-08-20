const mongoose = require('mongoose');

const soilSchema = mongoose.Schema({
  soilType: {
    type: String,
    required: true,
  },
  pHLevel: {
    type: Number,
    required: true,
  },
  nutrients: {
    type: [String],
    required: true,
  }
}, { timestamps: true });

const Soil = mongoose.model('Soil', soilSchema);
module.exports = Soil;
