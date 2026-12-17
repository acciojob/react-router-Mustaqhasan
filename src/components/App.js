
import React from "react";
import './../styles/App.css';
import { Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";

const App = () => {
  return (
    <div>
      <Link to={"/home"} >Home</Link>
      <Link to={"/about"}>About</Link>
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
      </Routes>

    </div>
  );
}

export default App
