const express = require('express');
let router = express.Router();

router.get('/', (req, res, next) => {
    res.status(200).json({
        message: 'Handling GET requests to /players'
    });
});

router.post('/', (req, res, next) => {    
    let player = {
        name: req.body.name,
        position: req.body.position
    };
    res.status(201).json({
        message: 'Handling POST requests to /players',
        created_player: player
    });
});

router.get('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;
    res.status(200).json({
        message: 'Handling GET requests to /players/:player_id',
        player_id: player_id
    });
});

router.patch('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;
    res.status(200).json({
        message: 'Handling PATCH requests to /players/:player_id',
        player_id: player_id
    });
});

router.delete('/:player_id', (req, res, next) => {
    const player_id = req.params.player_id;
    res.status(200).json({
        message: 'Handling DELETE requests to /players/:player_id',
        player_id: player_id
    });
});

module.exports = router;