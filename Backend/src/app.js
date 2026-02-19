const express = require('express');
const cookies = require('cookie-parser');
const authroute = require('./routes/auth.route');


const app = express();
app.use(express.json());
app.use(cookies());





app.use('/api/auth', authroute);







module.exports = app;