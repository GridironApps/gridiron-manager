const mongoose = require('mongoose');

let player_schema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: {
        type: String,
        required: true
    },
    position: String,
    age: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Player', player_schema);