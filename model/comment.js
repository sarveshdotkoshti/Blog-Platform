const mongoose = require("mongoose");

const commentschema = new mongoose.Schema({
    text:{
        type: String,
        required : true,
    },
    craetedBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    createdAt:{
        type: Date,
       default: Date.now,
    }

})

const Comment = commentschema;

module.exports = Comment;