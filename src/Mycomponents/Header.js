// Header.js
import React,{useState} from 'react';
import { Link } from 'react-router-dom';
import Lottie from "lottie-react";


export default function Header() {
  const [toggle,setToggle]=useState(false)
  const togglebtn=()=>{
     setToggle(prev => !prev);
    document.body.classList.toggle('dark-mode');
  }
  const getNavbarStyle = () => {
  return toggle
    ? { backgroundColor: "#111", color: "#eee" }
    : { backgroundColor: "#fff", color: "#111" };
};

  return (
    <>

    <nav style={{ padding: '1rem', ...getNavbarStyle(), position: 'relative' }}>
      


     <button className="but1"><Link to="/" style={{ marginRight: '1rem' }}>Hero</Link></button> 
      <button className='but2'><Link to="/about" style={{ marginRight: '1rem' }}>About</Link></button>
      <button className='but3'><Link to="/contact">Contact</Link></button>
       <button className='but9'><Link to="/portfolio">Portfolio</Link></button>
      <h2 className='myp'>My Portfolio</h2>
     <button
  className="toggle-btn"
  onClick={togglebtn}
  style={{ position: 'absolute', top: '1rem', right: '1rem' }}
>
  {toggle ? '🌙' : '☀️'}
</button>

    </nav></>
  );
}


