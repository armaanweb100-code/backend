import { useState, useEffect } from 'react'
import './App.css'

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

  return (
    <>
      <div className='container'>
        <form onSubmit={handleSubmit}>
          <input type="text" onChange={(e) => setName(e.target.value)}/>
          <input type="password" onChange={(e) => setPassword(e.target.value)} />

          <button type='submit'>submit</button>
        </form>
        <p className='message'>{msg}</p>
      </div>
    </>
  )
}

export default App
