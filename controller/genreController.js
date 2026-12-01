const db = require("...../models");\
const Genre = db.Genre;

async function getAllGenres(req, res) {
  try {
    const genres = await Genre.findAll();
    return res.status(200).json(genres);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function create(req, res) {
    try {
        const {nama, deskripsi} = req.body;

        if (!nama) {
            return res.status(400).json({ error: "Nama is required" });
        }

        const existingGenre = await Genre.findOne({ where: { nama } });

        if (existingGenre) {
            return res.status(400).json({ error: "Genre already exists" });
        }

        const genre = await Genre.create({
            nama,
            deskripsi,
        });

        return res.status(201).json({
            message: "Genre created successfully",
            data: genre
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const { nama, deskripsi } = req.body;

        const genre = await Genre.findByPk(id);

        if (!genre) {
            return res.status(404).json({ error: "Genre not found" });
        }

        await genre.update({
            nama,
            deskripsi
        });

        return res.status(200).json({
            message: "Genre updated successfully",
            data: genre
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;
        const genre = await Genre.findByPk(id);

        if (!genre) {
            return res.status(404).json({ error: "Genre not found" });
        }

        await genre.destroy();

        return res.status(200).json({
            message: "Genre removed successfully"
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    }
}

module.exports = {
    getAll,
    create,
    update,
    remove
};