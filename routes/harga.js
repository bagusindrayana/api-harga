const express = require('express');
const router = express.Router();
const {
  getHargaEmas,
  getHargaPerak,
  getHargaBeras,
  getAllHarga
} = require('../services/fetchHarga');

router.get('/', async (req, res) => {
  try {
    const result = await getAllHarga();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get('/emas', async (req, res) => {
  try {
    const emas = await getHargaEmas();
    res.json({
      success: true,
      data: emas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get('/perak', async (req, res) => {
  try {
    const perak = await getHargaPerak();
    res.json({
      success: true,
      data: perak
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

router.get('/beras', async (req, res) => {
  try {
    const beras = await getHargaBeras();
    res.json({
      success: true,
      data: beras
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
