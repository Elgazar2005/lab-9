import React from "react";
import { useState } from "react";

const UserCardTask = () => {
  const [show, setshow] = useState(false);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  return (
    <div>
      UserCardTask
      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <input
          type="text"
          value={age}
          onChange={(e) => {
            setAge(e.target.value);
          }}
        />
      </div>
      <button onClick={() => setshow(!show)}>show</button>
      <div>{show && `${name} is ${age} years old.`}</div>
    </div>
  );
};

export default UserCardTask;
