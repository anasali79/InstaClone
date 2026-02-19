const mongoose = require('mongoose')


const userSchema = new mongoose.Schema({
    username: {
        type: String,    
        required: [true, 'Username is required'],
        unique: [true, 'Username already exists'],   
    },  
    email: {
        type: String,    
        required: [true, 'Email is required'],
        unique: [true, 'Email already exists']
    },
    password: {
        type: String,    
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long']
    },
    bio: {
        type: String,
        default: ''
    },
    profileimage: {
        type: String,
        default: "https://ik.imagekit.io/xx3eszdxdh/default.webp"
    }
});

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;