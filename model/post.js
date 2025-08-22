const mongoose = require("mongoose");
const Comment = require('./comment')

const postschema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    content:{
        type: String,
        required : true,
    },
    tag:{
        type: [String],
        required: true,
    },
    author:{
        type : mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    comments: [Comment],
    createdAt:{
        type: Date,
       default: Date.now,
    }

})

const Post = mongoose.model('Post',postschema);

module.exports = Post;