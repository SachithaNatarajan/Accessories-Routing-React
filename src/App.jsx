import './App.css'
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./Component/Accessories/NavBar";
import Belts from './Component/Accessories/Belts';
import Shoes from './Component/Accessories/Shoes';
import Watch from './Component/Accessories/Watch';


export default function App() {
  
    
  return(

    <div>
      <>
      <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/belts" element={<Belts/>} />
        <Route path="/shoes" element={<Shoes/>} />
        <Route path="/watch" element={<Watch/>} />
      </Routes>
    </BrowserRouter>
    </>
</div> 
)}