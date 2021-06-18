const mongoose = require('mongoose');

let player_schema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: String,
    position: String,
    age: Number
});

module.exports = mongoose.model('Player', player_schema);