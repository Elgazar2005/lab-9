import React from "react";
import { useState } from "react";

export const ControlledInputTask = () => {
  const [username, setUsername] = useState("");

  return (
    <div>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      ></input>
      <p>current value:{username}</p>
    </div>
  );
};
