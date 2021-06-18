//import modules
const express = require('express');
const app = express();
const port = process.env.PORT || 80;

//start basic route logging in the terminal
const morgan = require('morgan');
app.use(morgan('dev'));

//serve the homepage
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Welcome to the future home of the Gridiron Manager game."
  });
});

//use api to get and set data
const api = require('./api.js');
app.use('/api', api);

//start the server
app.listen(port, function() {
    console.log("server is running");
});