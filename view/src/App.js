import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import SignUp from './components/SignUp';
import CreatePost from './components/CreatePost';
import PostDetail from './components/PostDeatail';
import PostList from './components/PostList';
import SideBar from './components/SideBar';
import Profile from './components/Profile';

import './App.css'

function App() {
    return (
        <div className='main'>
        <Router>
        <SideBar className="sidebar"/>
        <div className='content'>
            <Routes>
                <Route path="/" element={<PostList />} />
                <Route path="/signup" element={ <SignUp />} />
                <Route path="/login" element={ <Login />} />
                <Route path="/post" element={ <CreatePost />} />
                <Route path="/posts" element={ <PostList />} />
                <Route path="/posts/:postId" element={ <PostDetail />} />
                <Route path="/me" element={<Profile />} />
                <Route path="/posts/author/get" element={<PostList />} />
            </Routes>
        </div>
        </Router>
        </div>
    );
}

export default App;
