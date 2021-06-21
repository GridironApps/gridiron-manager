const mongoose = require('mongoose');

let player_schema = mongoose.Schema({
    _id: mongoose.Schema.Types.ObjectId,
    name: {
        type: String,
        required: true
    },
    high_school: {
        type: String
    },
    college: {
        type: String
    },
    current_team_id : {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Team'
    },
    position: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true,
        min: 21,
        max: 41 
    },
     height: {
         type: Number, //inches
         required: true,
         min: 60,
         max: 84
    },
    weight: {
        type: Number, //pounds
        required: true,
        min: 150,
        max: 450
    },
    speed: {
        type: Number,
        required: true,
        min: 0,
        max: 99
    }
});

module.exports = mongoose.model('Player', player_schema);