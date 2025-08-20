const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use('/api/plants', require('./routes/plantRoutes'));
app.use('/api/soils', require('./routes/soilRoutes'));
app.use('/api/plots', require('./routes/plotRoutes'));

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


app.use('/api/plants', (req, res, next) => {
  console.log("➡️  Request received at /api/plants");
  next();
}, require('./routes/plantRoutes'));

