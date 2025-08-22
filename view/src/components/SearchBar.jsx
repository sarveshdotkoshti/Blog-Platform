import React, { useState, useEffect } from 'react';

function SearchBar() {
    const [posts, setPosts] = useState([]);
    const [searchTag, setSearchTag] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                let query = '';
                if (searchTag) {
                    query = `?tag=${searchTag}`;
                }

                const response = await fetch(`http://localhost:8000/posts${query}`);
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                setError('Error fetching posts');
            }
        };

        fetchPosts();
    }, [searchTag]);

    const handleSearch = (e) => {
        e.preventDefault();
        // Trigger search (you can also update both tag and category in one search form)
    };

    return (
        <div>
            <h2>Blog Posts</h2>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Search by tag"
                    value={searchTag}
                    onChange={(e) => setSearchTag(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {error && <p>{error}</p>}

            <ul>
                {posts.map((post) => (
                    <li key={post._id}>
                        <h3>{post.title}</h3>
                        <p>{post.content}</p>
                        <p><strong>Tags:</strong> {post.tags.join(', ')}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SearchBar;
