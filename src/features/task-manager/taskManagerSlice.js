import {createSlice, nanoid} from "@reduxjs/toolkit";

const initialState = {
  tasks: JSON.parse(localStorage.getItem("redux-tasks")) || []
};

export const taskManagerSlice = createSlice({
  name: "Task Manager",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: nanoid(),
        task: action.payload,
        status: "Pending"
      };

      state.tasks.push(newTask);
      localStorage.setItem("redux-tasks", JSON.stringify(state.tasks));
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      localStorage.setItem("redux-tasks", JSON.stringify(state.tasks));
    },
    changeStatus: (state, action) => {
      state.tasks = state.tasks.map((task) => (
        task.id === action.payload.id ?
        {...task, status: action.payload.status}
        : task
      ));
      localStorage.setItem("redux-tasks", JSON.stringify(state.tasks));
    },
    updateTask: (state, action) => {
      state.tasks = state.tasks.map((task) => (
        task.id === action.payload.id ?
        {...task, task: action.payload.task}
        : task
      ));
      localStorage.setItem("redux-tasks", JSON.stringify(state.tasks));
    },
  }
});

export const {addTask, removeTask, changeStatus, updateTask} = taskManagerSlice.actions;

export default taskManagerSlice.reducer;