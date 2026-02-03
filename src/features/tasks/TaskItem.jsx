import React from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "./taskSlice";

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div style={{ border: "1px solid gray", margin: "5px", padding: "5px" }}>
      <h3>
        {task.title} - <em>{task.priority}</em>
      </h3>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      <button onClick={() => dispatch(toggleTask(task.id))}>
        Toggle Complete
      </button>
      <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
    </div>
  );
}
