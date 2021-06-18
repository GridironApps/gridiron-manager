const express = require('express');
const app = express();

const playerRoutes = require('./api/routes/players.js');
app.use('/players', playerRoutes);

const teamRoutes = require('./api/routes/teams.js');
app.use('/teams', teamRoutes);

const userRoutes = require('./api/routes/users.js');
app.use('/users', userRoutes);

//catch unsupported routes
app.use((req, res, next) => {
    let error = new Error('resource not found');
    error.status = 404;
    next(error);
});

//return errors in JSON format
app.use((error, req, res, next) => {
    res.status(error.status || 500);
    res.json({
        error: {
            message: error.message
        }
    });
});

module.exports = app;
