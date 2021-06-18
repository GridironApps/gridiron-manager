const express = require('express');
const app = express();

//setup body parsing so we can parse any incoming URLencoded and JSON data
app.use(express.urlencoded({
    extended: false
}));
app.use(express.json());

//prevent CORS errors
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*'); //could also allow only to http://gridironmanager.com
    res.header(
        'Access-Control-Allow-Headers',
        'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );
    if (req.method === 'OPTIONS'){
        res.header(
            'Access-Control-Allow-Methods',
            'DELETE, GET, PATCH, POST, PUT'
        );
        return res.status(200).json({});
    }
    next();
});

//connect to the database
const mongoose = require('mongoose');
mongoose.connect(
    'mongodb+srv://' + 
        process.env.DB_USER + 
        ':' + 
        process.env.DB_PASS + 
        '@' +
        process.env.DB_HOST + 
        '/' +
        process.env.DB_NAME + 
        '?retryWrites=true&w=majority',
        { 
            useNewUrlParser: true, 
            useUnifiedTopology: true 
        }
);

//handle api requests for player data
const playerRoutes = require('./api/routes/players.js');
app.use('/players', playerRoutes);

//handle api requests for team data
const teamRoutes = require('./api/routes/teams.js');
app.use('/teams', teamRoutes);

//handle api requests for user data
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
