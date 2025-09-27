import React from 'react';
import './hero.css';

export default function Hero({ avatar, name, message }) {
  return (
    <section className="hero" style={{ minHeight: '100vh', padding: '2rem' }}>
        
      <div style={{
        margin: '2rem auto',
        background: 'cyan',
       
      }}></div>
        <h1 className='hero1'>Hero Section</h1>
      <div className="circle">
        {avatar && <img src={avatar} alt={`${name} avatar`} />}
      </div>
      <h1 className='naming'>{name}</h1>
      <p>{message}</p>
    </section>
  );
}