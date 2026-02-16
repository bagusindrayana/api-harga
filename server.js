const express = require('express');
const cors = require('cors');
const hargaRoutes = require('./routes/harga');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'API Harga Commodities',
    endpoints: {
      all: '/api/harga',
      emas: '/api/harga/emas',
      perak: '/api/harga/perak',
      beras: '/api/harga/beras'
    }
  });
});

app.use('/api/harga', hargaRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint tidak ditemukan'
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
