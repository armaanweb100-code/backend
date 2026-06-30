import { useState, useEffect } from 'react'
import {Routes, Route} from 'react-router-dom'
import './App.css'
import Navbar from './nav.jsx'
import Signup from './signup.jsx'
import Home from './Home.jsx'


function App() {
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const r = await fetch("http://localhost:3000/login", {
      method: "post",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({name, password})
    })
    const data = await r.json();
    setMsg(data.message);
  }

  const handleSignup = async (e) => {
    e.preventDefault();
    const r = await fetch("http://localhost:3000/signup", {
      method: "post",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({name, password})
    })
    const data = await r.json();
    setMsg(data.message);
  }

  

  
  
  
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home handleSubmit={handleSubmit}  setName={setName} setPassword={setPassword}  msg={msg}/>}></Route>
      <Route path="/signup" element={<Signup handleSignup={handleSignup}  setName={setName} setPassword={setPassword}  msg={msg}/>}></Route>
    </Routes>
      </>
  )
}
export default App
