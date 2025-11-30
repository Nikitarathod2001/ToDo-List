import React, { useState } from 'react';
import {useSelector, useDispatch} from "react-redux";
import { removeTask, changeStatus, updateTask } from '../features/task-manager/taskManagerSlice';

const Todos = () => {

  const tasks = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const [taskInput, setTaskInput] = useState("");
  const [editId, setEditId] = useState(null);

  const editBtnHandler = (id, status, taskText) => {
    if (status === "Completed") {
      alert("Completed tasks cannot be edited.");
      return;
    }

    if (editId === null) {
      setEditId(id);
      setTaskInput(taskText);
    } else {
      if (taskInput.trim() !== "") {
        dispatch(updateTask({ id: id, task: taskInput }));
      } else {
        alert("Please enter a task.");
      }
      setEditId(null);
      setTaskInput("");
    }
  };

  return (
    <ul className='task-list'>
      {
        tasks.map((task) => (
          <li className='task-item' key={task.id}>
            {
              editId === task.id ?
              <>
                <input className='edit-input' type="text" value={taskInput} onChange={(e) => setTaskInput(e.target.value)}/>
              </>
              : <span className={`task-text ${task.status === "Completed" ? "completed-task" : ""}`}>
                {task.task}
              </span>
            }
            
            <div className='btn-group'>
              <button className='btn edit-btn' onClick={() => {editBtnHandler(task.id, task.status, task.task)}}>
                {editId === task.id ? "Done" : "Edit"}
              </button>

              <button className={`btn status-btn ${task.status === "Completed" ? "completed" : "pending"}`} onClick={() => dispatch(changeStatus({id: task.id, status: task.status === "Completed" ?  "Pending" : "Completed"}))}>
                {task.status}
              </button>

              <button className='btn delete-btn' onClick={() => dispatch(removeTask(task.id))}>
                Delete
              </button>
            </div>
          </li>
        ))
      }
    </ul>
  )
}

export default Todos
