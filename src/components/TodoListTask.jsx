import React from "react";

const todos = [
  { id: 1, title: "Study React" },
  { id: 2, title: "Finish Lab 9" },
  { id: 3, title: "Prepare for quiz" },
];

function TodoListTask() {
  return (
    <div>
      <h1>TodoListTask</h1>
      <ol>
        {todos.map((todo) => {
          return <li key={todo.id}>{todo.title}</li>;
        })}
      </ol>
    </div>
  );
}

export default TodoListTask;
