import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const deleteLast = () => {
    setInput(input.slice(0, -1));
  };

  const calculateResult = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  // 🔥 Keyboard Support
  useEffect(() => {
    const handleKey = (e) => {
      if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        setInput((prev) => prev + e.key);
      } else if (e.key === "Enter") {
        calculateResult();
      } else if (e.key === "Backspace") {
        deleteLast();
      } else if (e.key === "Escape") {
        clearInput();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [input]);

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", "%"
  ];

  const handleButton = (btn) => {
    if (btn === "C") clearInput();
    else if (btn === "DEL") deleteLast();
    else if (btn === "=") calculateResult();
    else handleClick(btn);
  };

  return (
    <div className="app">
      <div className="calculator">
        <h2>⚡ Smart Calculator</h2>

        <div className="display">{input || "0"}</div>

        <div className="buttons">
          {buttons.map((btn, i) => (
            <button key={i} onClick={() => handleButton(btn)}>
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;