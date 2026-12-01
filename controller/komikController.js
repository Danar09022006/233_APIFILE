const db = require("../models");

const Komik = db.Komik;
const Penulis = db.Penulis;
const Genre = db.Genre;

async function getAll(req, res) {
  try {
    const komiks = await Komik.findAll({
        include: {
            model: Penulis,
            as: "penulis",
            attributes: ["id", "nama"],
        },
        {
            model: Genre,
            as: "genre",
            through: { attributes: [] },
        }
    });
    res.json(komiks);
  } catch (error) {
    console.error("Error fetching komiks:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
