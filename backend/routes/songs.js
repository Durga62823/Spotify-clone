const router = require('express').Router();
let Song = require('../models/Song');

// Get all songs
router.route('/').get((req, res) => {
    Song.find()
        .then(songs => res.json(songs))
        .catch(err => res.status(400).json('Error: ' + err));
});

// Add a new song
router.route('/add').post((req, res) => {
    const name = req.body.name;
    const desc = req.body.desc;
    const image = req.body.image;

    const newSong = new Song({ name, desc, image });

    newSong.save()
        .then(() => res.json('Song added!'))
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
