import {configureStore} from "@reduxjs/toolkit";
import {taskManagerSlice} from "../features/task-manager/taskManagerSlice";

const store = configureStore({
  reducer: taskManagerSlice.reducer
});

export default store;