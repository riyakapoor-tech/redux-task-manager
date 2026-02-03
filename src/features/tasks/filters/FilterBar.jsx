import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setStatusFilter, setPriorityFilter } from "./filtersSlice";

export default function FilterBar() {
  const dispatch = useDispatch();
  const filters = useSelector(state => state.filters);

  return (
    <div style={{ marginBottom: "20px" }}>
      <select
        value={filters.status}
        onChange={e => dispatch(setStatusFilter(e.target.value))}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      <select
        value={filters.priority}
        onChange={e => dispatch(setPriorityFilter(e.target.value))}
      >
        <option value="all">All</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>
  );
}
