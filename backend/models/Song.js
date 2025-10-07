const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
    name: { type: String, required: true },
    desc: { type: String, required: true },
    image: { type: String, required: true }
});

module.exports = mongoose.model('Song', songSchema);
