const mongoose = require('mongoose');

const plotSchema = mongoose.Schema({
  location: {
    type: String,
    required: true,
  },
  areaSize: {
    type: Number,
    required: true,
  },
  soilType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Soil',
  },
  plantType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Plant',
  }
}, { timestamps: true });

const Plot = mongoose.model('Plot', plotSchema);
module.exports = Plot;
