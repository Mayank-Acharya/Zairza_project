import React from 'react';
import './contact1.css'
import { useState } from 'react';
import Signupform from './signupform';
export default function Contact({ email, phone }) { const [counter,setCounter]=useState(0);
  return (
    <section className="contact1" style={{ minHeight: '100vh', padding: '2rem' }}>
      <h2 className='c'>Contact:</h2>
      <ul className='contactdetails'>
        <li>Email: <a href={`mailto:${email}`}>{email}</a></li>
        <li>Phone: {phone}</li>
        <li>Address: xyz colony Bhubaneswar</li>
        <h2 className='but4' style={{display:'flex',textAlign:'center',justifyContent:'center',flexDirection:'column'}}>Your Counter Is: {counter}</h2>
       <div style={{textAlign:'center',marginTop:'30px',display:'flex',justifyContent:'center',padding:'20px',}}>
        
       <button className='but5' onClick={()=>{setCounter(counter+1)}}>Increment</button>
       <button className='but6' onClick={()=>{setCounter(counter-1)}}>Decrement</button>
       <button className='but7'onClick={()=>{setCounter(0)}}>Reset</button></div>
       <Signupform/>
      </ul>
    </section>
  );
}
