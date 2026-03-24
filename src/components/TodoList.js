import React, { useState } from "react";
import { useSelector } from "react-redux";
import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";

const TodoList = () => {
const todos = useSelector((state) => state.todo.todolist);


  const [showdone, setshowdone] = useState(false);

  return (
    <div className="todo-list">
      <AddTodo />

      <button onClick={() => setshowdone(!showdone)}>
        {showdone ? "Show undone" : "Show done"}
      </button>

      {todos
        .filter((todo) => todo.isDone === showdone)
        .map((todo) => (
          <TodoItem todo={todo} key={todo.id} />
        ))}
    </div>
  );
};

export default TodoList;
