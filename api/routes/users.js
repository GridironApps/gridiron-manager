const express = require('express');
const router = express.Router();

router.get('/', (req, res, next) => {
    res.status(200).json({
        message: 'Handling GET requests to /users'
    });
});

router.post('/', (req, res, next) => {
    res.status(201).json({
        message: 'Handling POST requests to /users'
    });
});

router.get('/:user_id', (req, res, next) => {
    const user_id = req.params.user_id;
    res.status(200).json({
        message: 'Handling GET requests to /users/:user_id',
        user_id: user_id
    });
});

router.patch('/:user_id', (req, res, next) => {
    const user_id = req.params.user_id;
    res.status(200).json({
        message: 'Handling PATCH requests to /users/:user_id',
        user_id: user_id
    });
});

router.delete('/:user_id', (req, res, next) => {
    const user_id = req.params.user_id;
    res.status(200).json({
        message: 'Handling DELETE requests to /users/:user_id',
        user_id: user_id
    });
});

module.exports = router;