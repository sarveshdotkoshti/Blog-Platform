import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import '../components style/CreatePost.css'

export default function CreatePost() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tag, setTag] = useState('');
    const navigate = useNavigate();
    const textareaRef = useRef(null);

    const handleInput = () => {
        const textarea = textareaRef.current;
        textarea.style.height = 'auto';           // Reset height
        textarea.style.height = `${textarea.scrollHeight}px`; // Set height based on scrollHeight
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Convert tags from comma-separated string to array
        const tagsArray = tag.split(',').map(t => t.trim());

        try {
            const response = await fetch('http://localhost:8000/post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Important for sending cookies
                body: JSON.stringify({
                    title,
                    content,
                    tag: tagsArray,
                }),
            });

            if (response.ok) {
                alert('Post created successfully!');
                navigate('/posts'); // Redirect to home or posts list
            } else{
                alert('Failed to create post.');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred while creating the post.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className='form'>
            <h2>Create a New Post</h2>
            <input className='title-input'
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <textarea className='textarea'
                ref={textareaRef}
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onInput={handleInput}
                style={{}}
                required
            />
            <input className='title-input'
                type="text"
                placeholder="Tags (comma separated)"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
            />
            <button type="submit" className='button'>
            <span class="button_top"> Create Post </span>
            </button>
        </form>
    );
}
