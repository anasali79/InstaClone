const express = require('express');
const authcontroller = require('./../controllers/auth.controller');

const authrouter = express.Router();


//register api
authrouter.post('/register', authcontroller.registerController); 


//login api
authrouter.post('/login', authcontroller.loginController);

//all users api

authrouter.get('/users',authcontroller.getusersController);

//logout api
authrouter.post('/logout', authcontroller.logoutController);




module.exports = authrouter;