const express = require('express');
const router = express.Router();
const { createSoil, getSoils } = require('../controllers/soilController');

router.post('/', createSoil);
router.get('/', getSoils);

module.exports = router;
