const db = require(".../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Penulis = db.Penulis;

async function register(req, res) {
  try {
    const { nama, email, password } = req.body;

    if (!nama || !email || !password) {
      return res.status(400).json({ error: "Nama, email, and password are required" });
    }

    const existingPenulis = await Penulis.findOne({ where: { email } });

    if (existingPenulis) {
      return res.status(400).json({ error: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const penulis = await Penulis.create({
      nama,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Penulis registered successfully",
      data: {
        id: penulis.id,
        nama: penulis.nama,
        email: penulis.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
