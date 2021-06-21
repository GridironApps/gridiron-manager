const express = require('express');
let router = express.Router();

const mongoose = require('mongoose');
const Player = require('../models/player.js');

router.get('/', (req, res, next) => {
    Player.find()
        .exec()
        .then(docs => {
            console.log(docs);
            res.status(200).json({
                message: 'Players retrieved successfully',
                count: docs.length,
                players: docs.map(doc => {
                    return {
                        _id: doc.id,
                        name: doc.name,
                        position: doc.position,
                        college: doc.college,
                        high_school: doc.high_school,
                        age: doc.age,
                        height: doc.height,
                        weight: doc.weight,
                        speed: doc.speed,
                        links: {
                            view_player: "GET http://" + req.headers.host + "/api/players/" + doc.id,
                            update_player: "PATCH http://" + req.headers.host + "/api/players/" + doc.id, //update this to add possible fields?
                            delete_player: "DELETE http://" + req.headers.host + "/api/players/" + doc.id,
                        }
                    };
                }),
                links: {
                    self: "GET http://" + req.headers.host + "/api/players/",
                    create_player: "POST http://" + req.headers.host + "/api/players/"
                }
            });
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
        age: req.body.age,
        college: req.body.college,
        high_school: req.body.high_school,
        height: req.body.height,
        weight: req.body.weight,
        speed: req.body.speed
    });

    //try to save the new player to the database
    player
        .save()
        .then(result => {
            console.log(result);
            res.status(201).json({
                message: 'Player created successfully',
                created_player: result,
                links: {
                    self: "POST http://" + req.headers.host + "/api/players/",
                    view_player: "GET http://" + req.headers.host + "/api/players/" + result.id,
                    update_player: "PATCH http://" + req.headers.host + "/api/players/" + result.id, //update this to add possible fields?
                    delete_player: "DELETE http://" + req.headers.host + "/api/players/" + result.id,
                }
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
            if (doc) {
                res.status(200).json({
                    message: 'Player retrieved successfully',
                    player: doc,
                    links: {
                        self: "GET http://" + req.headers.host + "/api/players/" + doc.id,
                        update_player: "PATCH http://" + req.headers.host + "/api/players/" + doc.id, //update this to add possible fields?
                        delete_player: "DELETE http://" + req.headers.host + "/api/players/" + doc.id,
                    }
                });
            } else {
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
            { _id: player_id },
            { $set: req.body }
        )
        .exec()
        .then(result => {
            console.log(result);
            res.status(200).json({
                message: 'Player updated successfully', //TODO show updated player?
                links: {
                    self: "PATCH http://" + req.headers.host + "/api/players/" + player_id,
                    view_player: "GET http://" + req.headers.host + "/api/players/" + player_id,
                    delete_player: "DELETE http://" + req.headers.host + "/api/players/" + player_id,
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

router.delete('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;

    Player
        .deleteOne({ _id: player_id })
        .exec()
        .then(result => {
            res.status(200).json({
                message: "Player deleted successfully",
                links: {
                    self: "DELETE http://" + req.headers.host + "/api/players/" + player_id,
                    view_all_players: "GET http://" + req.headers.host + "/api/players/",
                    create_player: "POST http://" + req.headers.host + "/api/players/"
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

module.exports = router;