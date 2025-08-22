import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function PostDetail() {
    const { postId } = useParams();
    const [post, setPost] = useState(null);
    const [error, setError] = useState(null);
    const [commentText, setCommentText] = useState('');
    const isLoggedIn = !!document.cookie.match(/token=([^;]+)/);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`http://localhost:8000/posts/${postId}`);

                if (!response.ok) {
                    throw new Error(`Error ${response.status}: ${response.statusText}`);
                }
                const data = await response.json();
                setPost(data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchPost();
    }, [postId]);

    const handleSubmitComment = async (e) => {
        e.preventDefault();
    
        try {
            const response = await fetch(`http://localhost:8000/posts/${postId}/comment`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Include cookies (which contain the JWT token)
                body: JSON.stringify({
                    text: commentText, // Only send comment text
                }),
            });
    
            if (response.ok) {
                const updatedPost = await response.json();
                setPost(updatedPost.post); // Update post with new comment
                setCommentText(''); // Clear the input
            } else {
                setError(response.json.error);
            }
        } catch (error) {
            setError('Error adding comment.');
        }
    };    

    if (!post) {
        return <p>Loading...</p>;
    }

    if(error) { return <p>error....</p>}

    return (
        <div>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <p><strong>Tags:</strong>{Array.isArray(post.tag) ? post.tag.join(', ') : 'No tags available'}</p>
            <p><strong>Author ID:</strong> {post.author}</p>
            <p><strong>Created At:</strong> {new Date(post.createdAt).toLocaleString()}</p>

            <h3>Comments</h3>
            <ul>
                {post.comments.map((comment) => (
                    <li key={comment._id}>
                        <p>{comment.text}</p>
                        <small>By: {comment.craetedBy}</small>
                    </li>
                ))}
            </ul>

            {isLoggedIn ? (
                <form onSubmit={handleSubmitComment}>
                    <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write a comment..."
                        required
                    />
                    <button type="submit">Submit</button>
                </form>
            ) : (
                <p>Please log in to add a comment.</p>
            )}
        </div>
    );
}

export default PostDetail;
