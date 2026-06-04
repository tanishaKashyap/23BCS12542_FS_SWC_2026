import { useState, useEffect } from 'react'
import './App.css'

function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  )
}

function Counter() {
  const [count, setCount] = useState(0)
  const [x, setX] = useState(1)

  useEffect(() => {
    document.title = `Count: ${count}`
    console.log('Count changed:', count)
  }, [count])

  const handleClick = () => {
    const newCount = count + 1

    setCount(newCount)

    if (newCount % 3 === 0) {
      setX(prevX => prevX * 2)
    }
  }

  return (
    <div>
      <h2>X: {x}</h2>
      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  )
}

export default App