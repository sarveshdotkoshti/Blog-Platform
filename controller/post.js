const Post = require('../model/post');

async function createPost(req,res){

   try{
      const author = req.user._id;
   const{title, content, tag} = req.body;
   const newPost = new Post({
    title,
    content,
    tag,
    author,
   });

   await newPost.save();
   res.status(200).json({ message: 'Post created successfully', post: newPost });
   } catch(err) {
      res.error('error occurred');
   }
   

}

async function getPosts(req,res) {
   const page = parseInt(req.query.page) || 1; // Default to page 1
   const limit = 10; // Default to 10 posts per page
   const tag = req.query.tag;

   let query = {};

   if (tag) {
      query.tag = tag;
   }

   try {
       const posts = await Post.find(query)
           .skip((page - 1) * limit) // Skip posts for previous pages
           .limit(limit); // Limit the number of posts per page

       const totalPosts = await Post.countDocuments(); // Get the total number of posts
       const totalPages = Math.ceil(totalPosts / limit); // Calculate total pages

       res.status(200).json({
           posts,
           currentPage: page,
           totalPages,
           totalPosts,
       });
   } catch (error) {
       res.status(500).json({ message: 'Error fetching posts', error });
   }
}
   
async function getPostByAuthor(req,res) {
   const id = req.user._id;
   console.log(id);
   try{
      const posts = await Post.find({author : id});

      if(posts.length === 0){
         res.json({message:'no post created by you yet'})
      }
      
      res.json(posts);
   } catch(err) {
      res.json({message: 'error getting posts',error: err })
   }
}

async function deletePost(req,res) {
   try{
      const post = await Post.findOneAndDelete({ _id: req.params.id });
      res.json({message:'post deleted' ,deletedpost: post})
   } catch(err) {
      res.error("error deleting post",err);
   }
   
}

async function getPostByPostId(req,res) {
   const {ById} = req.params;
   try {
      const post = await Post.findById(ById);
      if (!post) return res.status(404).json({ message: 'Post not found' });
      res.status(200).json(post);
  } catch (error) {
      res.status(500).json({ message: 'Error fetching post', error });
  }

}

module.exports = { createPost, getPosts ,getPostByAuthor, deletePost, getPostByPostId };