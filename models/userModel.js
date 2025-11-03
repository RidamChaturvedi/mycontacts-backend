const Mongoose = require('mongoose');

const userSchema = Mongoose.Schema({
    username:{
        type:String,
        required: [true, "Please add the username "],
        
    },
    email: {
        type: String,
        required: [true, "Please  add the user email Address"],
        unique: [true, "Email address already taken"],
    },

    password: {
        type:String,
        required:[true,"Please add the user Password"],
    },

});

module.exports =  Mongoose.model("User", userSchema);