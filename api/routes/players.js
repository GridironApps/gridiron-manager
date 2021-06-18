const express = require('express');
let router = express.Router();

const mongoose = require('mongoose');
const Player = require('../models/player.js');

router.get('/', (req, res, next) => {
    Player.find()
        .exec()
        .then(docs => {
            console.log(docs);
            res.status(200).json(docs);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        });
});

router.post('/', (req, res, next) => {
    //create a new player using the built-in model
    let player = new Player({
        _id: new mongoose.Types.ObjectId(),
        name: req.body.name,
        position: req.body.position,
        age: req.body.age
    });

    //try to save the new player to the database
    player
        .save()
        .then(result => {
            console.log(result);
            res.status(201).json({
                message: 'Handling POST requests to /players',
                created_player: result
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        });
});

router.get('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;
    
    Player.findById(player_id)
        .exec()
        .then(doc => {
            console.log(doc);
            if(doc){
            res.status(200).json({
                message: 'Handling GET requests to /players/:player_id',
                player_id: player_id,
                doc: doc
            });
        }else{
            res.status(404).json({
                message: 'Player not found for provided ID'
            });
        }
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            });
        });    
});

router.patch('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;

    //try to update the player in the database
    Player
        .updateOne(
            {_id: player_id},
            { $set: req.body}
        )
        .exec()
        .then(result => {
            console.log(result);
            res.status(200).json(result);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({error: err});
        });
});

router.delete('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;

    Player.remove({ _id: player_id })
        .exec()
        .then(result => {
            res.status(200).json(result);
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

module.exports = router;