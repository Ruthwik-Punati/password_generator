import { useState } from "react";
import "./styles.css";

export default function App() {
  const initialLength = 4;

  const [length, setLength] = useState(initialLength);
  console.log(length);
  const checkboxes = [
    { title: "Include Uppercase Letters", state: true },
    {
      title: "Include Lowercase letters",
      state: false,
    },
    {
      title: "Include Numbers",
      state: false,
    },
    {
      title: "Include Symbols",
      state: false,
    },
  ];

  return (
    <div className="container">
      {/* Password text and copy button */}
      <div className="header">
        <div className="title">klmhfvgd454</div>
        <button className="copyBtn">Copy</button>
      </div>

      {/* character length */}
      <div className="charLength">
        <span>
          <label>Character Length</label>
          <label>4</label>
        </span>
        <input
          type="range"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          min={initialLength}
          max="20"
        />
      </div>
      {/* checkboxes */}

      <div className="checkboxes">
        {checkboxes.map((checkbox, i) => {
          return (
            <div key={i}>
              <input checked={checkbox.state} type="checkbox" />
              <label>{checkbox.title}</label>
            </div>
          );
        })}
      </div>
      {/* strength */}
      {/* generate action */}
      <div className="action">
        <button className="genBtn">Generate Password</button>
      </div>
    </div>
  );
}
