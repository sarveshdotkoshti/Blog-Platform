const express = require("express");
const mongoose = require("mongoose");
const app= express();
const cookieParser = require('cookie-parser');
const cors = require('cors');


const User = require("./model/user.js");
const { createUser, getUser } = require("./controller/user.js");
const { authMiddleware } = require("./middlware/userAuth.js");
const { generateJWT } = require("./controller/generateJWT.js");
const { createPost,getPosts,getPostByAuthor,deletePost,getPostByPostId }
         = require("./controller/post.js");
const {addComment} = require("./controller/comment.js");

mongoose.connect('mongodb://127.0.0.1:27017/blogDb');

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:3000', // React app origin
    credentials: true, // Allows cookies to be sent
}));


app.get('/getUser',async(req,res) => {
    const users = await User.find({});
    res.json(users);
});

app.get('/me',authMiddleware ,getUser);

app.post('/signup',createUser);

app.post('/login', generateJWT);

app.post('/post',authMiddleware ,createPost);

app.get('/posts/:ById',getPostByPostId);

app.get('/posts',getPosts);

app.get('/posts/author/get',authMiddleware ,getPostByAuthor);

app.delete('/posts/auhtor/:id',deletePost);

app.post('/posts/:ById/comment',authMiddleware,addComment);

app.listen(8000,() => {
    console.log("server started");
});