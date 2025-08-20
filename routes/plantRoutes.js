const express = require('express');
const router = express.Router();
const { createPlant, getPlants } = require('../controllers/plantController');

console.log("🌱 Plant Routes Loaded");

router.post('/', (req, res, next) => {
  console.log("🌱 POST request received at /api/plants");
  next();
}, createPlant);

router.get('/', (req, res, next) => {
  console.log("🌿 GET request received at /api/plants");
  next();
}, getPlants);

module.exports = router
