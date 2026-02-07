console.log('app.js se esta ejecutando');
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/database');
const User = require('./models/User');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando 🚀' });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDB();
  await sequelize.sync();
  
  app.listen(PORT, () => {
    console.log(`🔥 Servidor corriendo en puerto ${PORT}`);
  });
};

startServer();
