const Post = require('../model/post')

async function addComment (req, res) {
    const { ById } = req.params;
    const { text } = req.body; // text and authorId are provided in the request body

    try {
        // Find the post by ID
        const post = await Post.findById(ById);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        // Create the new comment
        const newComment = { text, craetedBy: req.user._id };

        // Add the comment to the post's comments array
        post.comments.push(newComment);

        // Save the post with the new comment
        await post.save();

        res.status(200).json({ message: 'Comment added successfully', post });
    } catch (error) {
        res.status(500).json({ message: 'Error adding comment in be', error });
    }
}

module.exports = {addComment};