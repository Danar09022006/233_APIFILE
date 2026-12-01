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

async function create(req, res) {
  try {
    const { judul, penulisId, genreIds } = req.body;
    const penulis = await Penulis.findByPk(penulisId);
    if (!penulis) {
        return res.status(404).json({ error: "Penulis not found" });
    }
    const komik = await Komik.create({ judul, sinopsis, tahun_terbit, gambar, penulis_id: penulisId });
    if (genreIds && genreIds.length > 0) {
        const genres = await Genre.findAll({
            where: { id: genreIds }
        });
        await komik.setGenres(genres);
    }

    const result = await Komik.findByPk(komik.id, {
        include: [
            {
                model: Penulis,
                as: "penulis",
            },
            {
                model: Genre,
                as: "genre",
                through: { attributes: [] },
            },
        ],
    });
            
    return res.status(201).json({
        message: "Komik created successfully",
        data: result,
    });
  } catch (error) {
    console.error("Error creating komik:", error);
    res.status(500).json({ error: "Internal server error" });
  }
    }

    async function update(req, res) {
        try {
            const { id } = req.params;
            const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;

            const komik = await Komik.findByPk(id);
            if (!komik) {
                return res.status(404).json({ error: "Komik not found" });
            }

            await komik.update({ judul, sinopsis, tahun_terbit, penulis_id });

            if (genre_ids) {
                const genres = await Genre.findAll({
                    where: { id: genre_ids }
                });
                await komik.setGenres(genres);
            }

            const result = await Komik.findByPk(komik.id, {
                include: [
                    {model: Penulis, as: "penulis"},
                    {model: Genre, as: "genre", through: { attributes: [] }},
                ],
            });
            
            return res.json({
                message: "Komik updated successfully",
                data: result,
            });
        } catch (error) {
            console.error("Error updating komik:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    }

    async function remove(req, res) {
        try {
            const { id } = req.params;

            const komik = await Komik.findByPk(id);
            if (!komik) {
                return res.status(404).json({ error: "Komik not found" });
            }

            await komik.destroy();
            return res.json({ message: "Komik deleted successfully" });
        } catch (error) {
            console.error("Error deleting komik:", error);
            res.status(500).json({ error: "Internal server error" });
        }
    }

module.exports = {
    getAll,
    create,
    update,
    remove,
};