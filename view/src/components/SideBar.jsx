import { Link } from 'react-router-dom';

import "../components style/SideBar.css";

export default function SideBar(){

    return <div className="sidebar-container">
        <h1 className="logo">BlogAura</h1>
        <ul className='sidebar-ul'>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/me"}>Profile</Link></li>
            <li><Link to={"/post"}>Create Post</Link></li>
            <li><Link to={"/posts/author/get"}>Posts</Link></li>
            <li><Link to={"/login"}>Account</Link></li>
        </ul>
    </div>
}