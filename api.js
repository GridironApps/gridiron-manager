const express = require('express');
const app = express();

const playerRoutes = require('./api/routes/players.js');
app.use('/players', playerRoutes);

const teamRoutes = require('./api/routes/teams.js');
app.use('/teams', teamRoutes);

const userRoutes = require('./api/routes/users.js');
app.use('/users', userRoutes);

module.exports = app;
