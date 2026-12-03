import React from "react";
import { useState } from "react";

const RegisterTask = () => {
  const [Email, SetEmail] = useState("");
  const [Password, SetPassowrd] = useState("");
  const [error, Seterror] = useState("");
  const Handle_Form = (e) => {
    e.preventDefault();
    if (!Email.includes("@")) {
      Seterror("Invalid email format");
      return;
    }
    if (Password.length < 6) {
      Seterror("Password must be at least 6 characters");
      return;
    }
    Seterror("Registration is successful");
  };
  return (
    <div>
      RegisterTask
      <form action="" onSubmit={Handle_Form}>
        <input
          type="type"
          value={Email}
          onChange={(e) => SetEmail(e.target.value)}
        />
        <input
          type="password"
          value={Password}
          onChange={(e) => SetPassowrd(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
      <p>{error}</p>
    </div>
  );
};

export default RegisterTask;
