const express = require('express');
const userModle = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authrouter = express.Router();

//register api
 async function registerController (req, res){
    const {email, username, password, bio, profileimage} = req.body;

    const useralreadyexists = await userModle.findOne({
        $or: 
        [
        {email}, 
        {username}
        ] 
        });

    if(useralreadyexists){
        return res.status(409).
        json({message: 'user already exists with this ' + 
            (useralreadyexists.email === email ? 'email' : 'username' )  
        });
    }
    
    const hashed = bcrypt.hashSync(password, 10);

    const newuser = await userModle.create({
        email,
        username,
        password: hashed,
        bio,
        profileimage
    });

    const token = jwt.sign(
    {id: newuser._id}, 
    process.env.JWT_SECRET_KEY, 
    {expiresIn: '1d'});

    res.cookie('token', token);


    res.status(201).json({message: 'User created successfully', 
        newuser: {
            email: newuser.email,
            username: newuser.username,
            bio: newuser.bio,
            profileimage: newuser.profileimage,
            token
        }
    });
};

//login api
async function loginController (req, res){
    const {email, password, username} = req.body;

    const user = await userModle.findOne({
        $or:
        [
        {
            username: username
        },
        {
            email: email
        }
    
        ]
    });

    if(!user){
        return res.status(404).json({message: 'User not found'});
    }

    const isMatch = bcrypt.compareSync(password, user.password);

    if(!isMatch){
        return res.status(401).json({message: 'Invalid credentials'});
    }

    const token = jwt.sign(
        {id: user._id}, 
        process.env.JWT_SECRET_KEY, 
        {expiresIn: '1d'});

    res.cookie('token', token);

    res.status(200).json({message: 'User logged in successfully', 
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileimage: user.profileimage,
            token
        }
    });
};


//all users api
async function getusersController (req, res) {
    const users = await userModle.find().select('-password');
    res.status(200).json({users});
};


//logout api
async function logoutController (req, res) {
    res.clearCookie('token');
    res.status(200).json({message: 'User logged out successfully'});
};

module.exports = {
    registerController,
    loginController,
    getusersController,
    logoutController
      };