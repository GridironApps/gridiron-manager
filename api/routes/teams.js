const express = require('express');
let router = express.Router();

const mongoose = require('mongoose');
const Team = require('../models/team.js');
const Player = require('../models/player.js');

router.get('/', (req, res, next) => {
    Team
        .find()
        .exec()
        .then(docs => {
            res.status(200).json({
                message: "teams retrived successfully",
                count: docs.length,
                teams: docs.map(doc => {
                    return{
                        _id: doc.id,
                        name: doc.name,
                        links: {
                            view_team: "GET http://" + req.headers.host + "/api/teams/" + doc.id,
                            update_team: "PATCH http://" + req.headers.host + "/api/teams/" + doc.id, //update this to add possible fields?
                            delete_team: "DELETE http://" + req.headers.host + "/api/teams/" + doc.id,
                        }
                    }
                }),
                links: {
                    self: "GET http://" + req.headers.host + "/api/teams",
                    create_team: "POST http://" + req.headers.host + "/api/teams"
                }
            });
        })
        .catch(err => {
            res.status(500).json({
                error: err
            })
        });
});

router.post('/', (req, res, next) => {
    let team = new Team({
       _id: mongoose.Types.ObjectId(),
       name: req.body.name
    });

    team
        .save()
        .then(result => {
            res.status(201).json({
                message: 'team created successfully',
                created_team: result,
                links: {
                    self: "POST http://" + req.headers.host + "/api/teams",
                    view_team: "GET http://" + req.headers.host + "/api/teams/" + result.id,
                    update_team: "PATCH http://" + req.headers.host + "/api/teams/" + result.id, //update this to add possible fields?
                    delete_team: "DELETE http://" + req.headers.host + "/api/teams/" + result.id,
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({
                error: err
            })
        });
});

router.get('/:team_id', (req, res, next) => {
    const team_id = req.params.team_id;

    Team.findById(team_id)
        .exec()
        .then(doc => {
            console.log(doc);
            if (doc) {
                res.status(200).json({
                    message: 'team retrieved successfully',
                    team: doc,
                    links: {
                        self: "GET http://" + req.headers.host + "/api/teams/" + doc.id,
                        update_player: "PATCH http://" + req.headers.host + "/api/teams/" + doc.id, //update this to add possible fields?
                        delete_player: "DELETE http://" + req.headers.host + "/api/teams/" + doc.id,
                    }
                });
            } else {
                res.status(404).json({
                    message: 'team not found for provided id'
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

router.patch('/:team_id', (req, res, next) => {
    const team_id = req.params.team_id;

    //try to update the team in the database
    Team
        .updateOne(
            { _id: team_id },
            { $set: req.body }
        )
        .exec()
        .then(result => {
            console.log(result);
            res.status(200).json({
                message: 'team updated successfully',
                links: {
                    self: "PATCH http://" + req.headers.host + "/api/teams/" + team_id,
                    view_player: "GET http://" + req.headers.host + "/api/teams/" + team_id,
                    delete_player: "DELETE http://" + req.headers.host + "/api/teams/" + team_id,
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

router.delete('/:team_id', (req, res, next) => {
    const team_id = req.params.team_id;

    Team
        .deleteOne({ _id: team_id })
        .exec()
        .then(result => {
            res.status(200).json({
                message: "team deleted successfully",
                links: {
                    self: "DELETE http://" + req.headers.host + "/api/teams/" + team_id,
                    view_all_teams: "GET http://" + req.headers.host + "/api/teams",
                    create_team: "POST http://" + req.headers.host + "/api/teams"
                }
            });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ error: err });
        });
});

//
//  work with the roster
//

router.get('/:team_id/players', (req, res, next) => {
    const team_id = req.params.team_id;

    Player.find({current_team_id: team_id})
        .exec()
        .then(doc => {
            console.log(doc);
            if (doc) {
                res.status(200).json({
                    message: 'players retrieved successfully',
                    count: doc.length,
                    players: doc
                });
            } else {
                res.status(404).json({
                    message: 'team not found for provided id'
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

module.exports = router;