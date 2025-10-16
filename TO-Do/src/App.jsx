import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ToDoUI from './components/ToDoUI'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ToDoUI/>
    </>
  )
}

export default App
