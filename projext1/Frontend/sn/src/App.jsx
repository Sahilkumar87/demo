import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("");
  return (
    <div className="bg-black">
    <h1 className="text-center text-2xl bg-black text-pink-300 h-full w-full"> App is Running...</h1>

    </div>
  )
}

export default App
