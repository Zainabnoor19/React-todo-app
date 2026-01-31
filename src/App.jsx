import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Button from './utils/button'
import './App.css'

function App() {
  const [value, setValue] = useState('')
  const [todos, setTodos] = useState([])
  const [editIndex, setEditIndex] = useState(null)

  const add = () => {
  if (!value.trim()) return

  if (editIndex !== null) {
    const updatedTodos = [...todos]
    updatedTodos[editIndex] = value
    setTodos(updatedTodos)
    setEditIndex(null)
  } else {
    setTodos([...todos, value])
  }

  setValue('')
}

  const changeVal = (e) => {
    console.log(e.target.value);
    setValue(e.target.value)
  }

  const edit = (index) => {
  setValue(todos[index])
  setEditIndex(index)
}

const dlt = (index) => {
  const filtered = todos.filter((_, i) => i !== index)
  setTodos(filtered)
}


  return (
    <>
    <h1>Todo App</h1>
     <div className="app">
      <div className="input-box">
        <input
          type="text"
          value={value}
          onChange={changeVal}
          placeholder="Add new task..."
        />
        <Button onClick={add} value={'Add'} variant="primary" />
      </div>

      <div className="todo-container">
        {todos.map((el, i) => (
        <div className="todo-card" key={i}>
          <p>{el}</p>

          <div className="card-btns">
            <Button onClick={() => edit(i)} value="Edit" variant="secondary" />
            <Button onClick={() => dlt(i)} value="Delete" variant="secondary" />
          </div>
        </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App
