import React from "react";
import { useDispatch } from "react-redux";
import { doneTask, removeTask } from "../redux/todoSlice/TodoSlice";
import EditTask from "./EditTask";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <div className={`todo-item ${todo.isDone ? "done" : "undone"}`}>
      
      <div className="text">
        <h2>{todo.title}</h2>
        <p>{todo.description}</p>
      </div>

      <span onClick={() => dispatch(doneTask({ id: todo.id }))}>
        {todo.isDone ? "Not Done" : " Done"}
      </span>

      <EditTask todo={todo} />

      <button onClick={() => dispatch(removeTask({ id: todo.id }))}>
        Remove
      </button>

    </div>
  );
};

export default TodoItem;
