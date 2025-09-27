import Contact from './Mycomponents/Contact';
import './App.css';
import About from './Mycomponents/About';
import Header from './Mycomponents/Header';
import Hero from './Mycomponents/Hero';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Portfolio from "./Mycomponents/Portfolio";
function App() {
  return (
    <div className="App">
      
       <Router>
      <Header /> 
      
      <Routes>
        
        <Route path="/" element={<Hero avatar="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5FkP2BVY99UzU8EK1o8A5PCPw1OHDEgVSHQ&s" name="Mayank Kumar Acharya" message={"Hii i am really passionate and looking forward in my life..."} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact email="mayank@example.com" phone="+91 1234567890" />} />
        <Route path="/portfolio" element={<Portfolio/>}/>
      </Routes>
    </Router>
      
      {/* <Hero></Hero>
      <About></About>
      <Contact ></Contact> */}
    </div>
  );
}

export default App;
