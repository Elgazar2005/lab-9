import React from "react";

export const CounterButton = ({ increament }) => {
  return (
    <div>
      <button onClick={increament}>increase</button>
    </div>
  );
};
