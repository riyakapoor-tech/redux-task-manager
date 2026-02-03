import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [
      { id: 1, title: "Learn Redux", completed: false, priority: "high" },
      { id: 2, title: "Build Project", completed: false, priority: "medium" }
    ]
  },
  reducers: {
    addTask: (state, action) => {
      state.items.push({
        id: Date.now(), // unique id
        title: action.payload.title,
        completed: false,
        priority: action.payload.priority
      });
    },
    toggleTask: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    }
  }
});

export const { addTask, toggleTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;
