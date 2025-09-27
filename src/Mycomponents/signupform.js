import React, { useState } from "react";

const Signupform = () => {
  const [sign, setsign] = useState({ name: "", email: "" });
  const [error, seterror] = useState({});

  const handlechange = (e) => {
    setsign({ ...sign, [e.target.name]: e.target.value });
  };

  const Validate = () => {
    let newerrors = {};
    if (!sign.name.trim()) {
      newerrors.name = "Name is required";
    }
    if (!sign.email.trim()) {
      newerrors.email = "Email is required";
    }
    seterror(newerrors);

   
    return Object.keys(newerrors).length === 0;
  };

  const handlesubmit = (e) => {
    e.preventDefault(); 
    if (Validate()) {
      alert("Your Form is submitted successfully!");
     
    }
  };

  return (
    <div>
      <form className="container" onSubmit={handlesubmit}>
        <div className="form">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            name="name"
            value={sign.name}
            onChange={handlechange}
          />
          {error.name && <p style={{color:"red"}}>{error.name}</p>}
        </div>

        <div className="form1">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            name="email"
            value={sign.email}
            onChange={handlechange}
          />
          {error.email && <p style={{color:"red"}}>{error.email}</p>}
        </div>

      
        <button style={{backgroundColor:"yellow",color:"blue"}} type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Signupform;
