const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const productRoutes = require('./routes/productRoutes');
const authRoutes = require("./routes/authRoutes");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log(err));

app.use('/api/products', productRoutes);
app.use("/api/auth", authRoutes);

app.get('/', (req, res) => {
  res.send('Backend toko online berjalan');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});