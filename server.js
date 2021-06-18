const express = require('express');
const app = express();
const port = process.env.PORT || 80;
const api = require('./api.js');

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Welcome to the future home of the Gridiron Manager game."
  });
});

app.use('/api', api);

app.listen(port, function() {
    console.log("server is running");
});