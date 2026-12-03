import React from "react";
import { useState } from "react";

const WelcomeTask = () => {
  const [isVisible, setIsVisible] = useState(false);
  let message;
  if (isVisible) {
    message = "Hello! This text is conditionally rendered.";
  } else {
    message = "Hidden  click the button to show.";
  }
  return (
    <div>
      <h1>WelcomeTask</h1>
      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle Visibility
      </button>
      <p>{message}</p>
    </div>
  );
};

export default WelcomeTask;
