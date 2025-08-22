import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import "../components style/PostList.css"

function PostList() {
    const [posts, setPosts] = useState([]);
    const [searchTag, setSearchTag] = useState(''); // State for tag input
    const [currentPage, setCurrentPage] = useState(1); // Track the current page
    const [totalPages, setTotalPages] = useState(1); // Track total number of pages
    const [error, setError] = useState(null);

    const fetchPosts = async (query='',page) => {
        try {
            query += query ? `&page=${page}` : `?page=${page}`;
            const response = await fetch(`http://localhost:8000/posts`);
            const data = await response.json();
            setPosts(data.posts);
            setCurrentPage(data.currentPage);
            setTotalPages(data.totalPages);
        } catch (error) {
            setError('Error fetching posts');
        }
    };

     // Trigger search when form is submitted
    const handleSearch = (e) => {
        e.preventDefault(); // Prevent page reload on form submission
         let query = `?tag=${searchTag}`;

        // Fetch posts based on the query
        fetchPosts(query,currentPage);
    };

        // Fetch posts when component mounts or when page changes
        useEffect(() => {
            fetchPosts(currentPage);
        }, [currentPage]);
    
        // Handle pagination (next and previous)
        const handleNextPage = () => {
            if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1);
            }
        };
    
        const handlePreviousPage = () => {
            if (currentPage > 1) {
                setCurrentPage(currentPage - 1);
            }
        };

    return (
        <div className='main-container'>

            <form onSubmit={handleSearch}>
<div class="input-container">
    <input
     class="input"
     name="text"
     type="text"
     placeholder="Search the blog by tag..."
    />
<span class="icon"> 
<svg width="19px" height="19px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path opacity="1" d="M14 5H20" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path opacity="1" d="M14 8H17" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M21 11.5C21 16.75 16.75 21 11.5 21C6.25 21 2 16.75 2 11.5C2 6.25 6.25 2 11.5 2" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path> <path opacity="1" d="M22 22L20 20" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
</span>
</div>  
            </form>

            <ul className='post-list'>
                {posts.map((post, index) => (
                    <li  
                    className={`post ${index % 3 === 0 ? 'even-post' : 'odd-post'}`}
                    key={post._id}>
                        <Link to={`/posts/${post._id}`}>{post.title}</Link>
                    </li>
                ))}
            </ul>

             {/* Pagination Controls */}
             { !posts && 
             <div>
                <button onClick={handlePreviousPage} disabled={currentPage === 1}>
                    Previous
                </button>
                <span> Page {currentPage} of {totalPages} </span>
                <button onClick={handleNextPage} disabled={currentPage === totalPages}>
                    Next
                </button>
             </div>
             }
             
        </div>
    );
}

export default PostList;
