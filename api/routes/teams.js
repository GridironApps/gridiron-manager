const express = require('express');
let router = express.Router();

router.get('/', (req, res, next) => {
    res.status(200).json({
        message: 'Handling GET requests to /teams'
    });
});

router.post('/', (req, res, next) => {
    let team = {
        name: req.body.name
    };
    res.status(201).json({
        message: 'Handling POST requests to /teams',
        created_team: team
    });
});

router.get('/:team_id', (req, res, next) => {
    const team_id = req.params.team_id;
    res.status(200).json({
        message: 'Handling GET requests to /teams/:team_id',
        team_id: team_id
    });
});

router.patch('/:team_id', (req, res, next) => {
    const team_id = req.params.team_id;
    res.status(200).json({
        message: 'Handling PATCH requests to /teams/:team_id',
        team_id: team_id
    });
});

module.exports = router;