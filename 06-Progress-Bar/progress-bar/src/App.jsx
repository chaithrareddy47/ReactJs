import { useState } from "react"


const App = () => {
  const [count, setCount] = useState(10)
  const handleCount = () => {
    setCount((prev => prev + 10))
  }
  const handleDec = () => {
    if (count > 0) {
      setCount(prev => prev - 10)
    }
  }
  return (
    <div className="progress-card">
      <h1>Progress Bar</h1>
      <div className="progress-bar">{ count}%</div>
      <div>
        <button onClick={handleCount}>+10%</button>
        <button onClick={handleDec}>-10%</button>
      </div>
    </div>
  )
}

export default App
