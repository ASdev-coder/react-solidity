import React from "react";
import "./Button.css"; // просто импортируем css

function Button({ children, onClick, disabled, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="button"
    >
      {children}
    </button>
  );
}

export default Button;
