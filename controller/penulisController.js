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

async function login(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }
        
        const penulis = await Penulis.findOne({ where: { email } });

        if (!penulis) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const validPassword = await bcrypt.compare(password, penulis.password);

        if (!validPassword) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const token = jwt.sign({id: [penulis.id, nama: penulis.nama, email: penulis.email]}, process.env.JWT_SECRET, { expiresIn: "1h" });

        return res.status(200).json({
            message: "Login successful",
            token,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
  register,
  login,
};