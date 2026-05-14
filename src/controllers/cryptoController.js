const Crypto = require("../models/Crypto");

const getAllCrypto = async (req, res, next) => {
  try {
    const crypto = await Crypto.find().sort({ name: 1 });
    res.json({ success: true, data: crypto });
  } catch (error) {
    next(error);
  }
};

const getTopGainers = async (req, res, next) => {
  try {
    const gainers = await Crypto.find().sort({ change24h: -1 }).limit(10);
    res.json({ success: true, data: gainers });
  } catch (error) {
    next(error);
  }
};

const getNewListings = async (req, res, next) => {
  try {
    const newest = await Crypto.find().sort({ createdAt: -1 }).limit(10);
    res.json({ success: true, data: newest });
  } catch (error) {
    next(error);
  }
};

const createCrypto = async (req, res, next) => {
  try {
    const { name, symbol, price, image, change24h } = req.body;

    if (!name || !symbol || !price || !image || change24h === undefined) {
      res.status(400);
      throw new Error("All crypto fields are required");
    }

    const crypto = await Crypto.create({
      name,
      symbol,
      price,
      image,
      change24h,
    });

    res.status(201).json({
      success: true,
      message: "Crypto created successfully",
      data: crypto,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCrypto,
  getTopGainers,
  getNewListings,
  createCrypto,
};
