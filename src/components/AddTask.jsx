import React from 'react'
import { useState } from 'react';
import {useDispatch} from "react-redux";
import { addTask } from '../features/task-manager/taskManagerSlice';

const AddTask = () => {

  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const onAddHandler = (e) => {
    e.preventDefault();
    if(task.trim() !== "") {
      dispatch(addTask(task));
      setTask("");
    }
    else {
      alert("Please enter a task");
    }  
  };

  return (
    <form className='add-form' onSubmit={onAddHandler}>
      <input className='input-box' type="text" placeholder='Enter a task...' value={task} onChange={(e) => setTask(e.target.value)} />
      <button className='btn add-btn' type='submit'>
        Add
      </button>
    </form>
  )
}

export default AddTask
