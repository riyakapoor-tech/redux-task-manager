import React from "react";
import TaskForm from "./features/tasks/TaskForm";
import FilterBar from "./features/tasks/filters/FilterBar";
import TaskList from "./features/tasks/TaskList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>
      <TaskForm />
      <FilterBar />
      <TaskList />
    </div>
  );
}

export default App;
