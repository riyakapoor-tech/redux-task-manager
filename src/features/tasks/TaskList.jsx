import React from "react";
import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = useSelector((state) => state.tasks.items);
  const filters = useSelector((state) => state.filters);

  const filteredTasks = tasks.filter((task) => {
    const statusMatch =
      filters.status === "all"
        ? true
        : filters.status === "completed"
        ? task.completed
        : !task.completed;

    const priorityMatch =
      filters.priority === "all" ? true : task.priority === filters.priority;

    return statusMatch && priorityMatch;
  });

  return (
    <div>
      {filteredTasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        filteredTasks.map((task) => <TaskItem key={task.id} task={task} />)
      )}
    </div>
  );
}
