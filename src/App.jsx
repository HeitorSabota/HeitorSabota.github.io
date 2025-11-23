import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";
import Header from "./components/Header";

export default function App(){
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(()=>{
    const root = document.documentElement;
    if(dark){
      root.classList.add('dark');
      localStorage.setItem('theme','dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme','light');
    }
  },[dark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen py-8">
        <div className="container">
          <Header dark={dark} setDark={setDark} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:id" element={<Details />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
