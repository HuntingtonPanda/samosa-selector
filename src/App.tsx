import './App.css'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [mult, setMult] = useState(1)

  const increaseCount=() => {
    setCount(count + mult)
  }

  const buyDoubleStuffed=() => {
    if (count >= 10) {
      setMult(mult * 2);
      setCount(count - 10);
    }
  }

  const buyPartyPacked=() => {
    if (count >= 100) {
      setMult(mult * 5);
      setCount(count - 100);
    }
  }

  const buyFullFeast=() => {
    if (count >= 1000) {
      setMult(mult * 10);
      setCount(count - 1000);
    }
  }

  return (
    <div className = "App">
      <div className = "header">
        <h1>Samosa Selector</h1>
        <h2>Count: {count}</h2>
        <img className = "samosa" 
          onClick = {increaseCount}
          src="https://png.pngtree.com/png-vector/20240804/ourmid/pngtree-mouth-watering-chicken-samosas-with-a-crispy-golden-crust-png-image_13373256.png"></img>
      </div>
      
      <div className='container'>
        <div className='upgrade'>
          <h3>Double Stuffed 👯‍♀️</h3>
          <p>2x per click</p>
          <button onClick={buyDoubleStuffed}>10 samosas</button>
        </div>
        <div className='upgrade'>
          <h3>Party Pack 🎉</h3>
          <p>5x per click</p>
          <button onClick={buyPartyPacked}>100 samosas</button>
        </div>
        <div className='upgrade'>
          <h3>Full Feast 👩🏽‍🍳</h3>
          <p>10x per click</p>
          <button onClick={buyFullFeast}>1000 samosas</button>
        </div>
      </div>
    </div>
  )
}

export default App
