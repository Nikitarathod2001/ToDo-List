import React from 'react'
import AddTask from './components/AddTask'
import Todos from './components/Todos'

const App = () => {
  return (
    <div className='app-container'>
      <h1 className='title'>To-Do List App</h1>
      <AddTask/>
      <Todos/>
    </div>
  )
}

export default App
