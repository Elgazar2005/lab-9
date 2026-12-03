import React from "react";
import WelcomeTask from "./components/WelcomeTask";
import { ControlledInputTask } from "./components/ControlledInputTask";
import RegisterTask from "./components/RegisterTask";
import { CounterButton } from "./components/CounterButton";
import { useState } from "react";
import UserCardTask from "./components/UserCardTask";
import TodoListTask from "./components/TodoListTask";

export const App = () => {
  const [ count, setcount ] = useState(0);
  const increament = () => {
    setcount(count + 1);
  };
  return (
    <div>
      <WelcomeTask />
      <ControlledInputTask />
      <RegisterTask />
      <CounterButton increament={increament} />
      <h1>count:{count}</h1>
      <UserCardTask/>
      <TodoListTask/>
    </div>
  );
};
export default App;
