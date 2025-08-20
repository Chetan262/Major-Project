const express = require('express');
const router = express.Router();
const { createPlot, getPlots } = require('../controllers/plotController');

router.post('/', createPlot);
router.get('/', getPlots);

module.exports = router;
