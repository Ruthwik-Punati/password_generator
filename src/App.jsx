import { useState } from "react";
import "./styles.css";
import usePasswordGenerator from "./hooks/usePasswordGenerator";

const initialCheckboxData = [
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

export default function App() {
  const initialLength = 4;

  const [length, setLength] = useState(initialLength);
  const [checkboxData, setCheckboxData] = useState(initialCheckboxData);
  const { password, generatePassword, errorMessage } = usePasswordGenerator();
  const handleCheckboxData = (i) => {
    const updatedData = [...checkboxData];
    updatedData[i].state = !updatedData[i].state;
    setCheckboxData(updatedData);
  };

  return (
    <div className="container">
      {/* Password text and copy button */}
      {password && (
        <div className="header">
          <div className="title">{password}</div>
          <button className="copyBtn">Copy</button>
        </div>
      )}

      {/* character length */}
      <div className="charLength">
        <span>
          <label>Character Length</label>
          <label>{length}</label>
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
        {checkboxData.map((checkbox, i) => {
          return (
            <div key={i}>
              <input
                onChange={() => {
                  handleCheckboxData(i);
                }}
                checked={checkbox.state}
                type="checkbox"
              />
              <label>{checkbox.title}</label>
            </div>
          );
        })}
      </div>
      {/* strength */}
      {/* generate action */}
      <div className="action">
        <button
          className="genBtn"
          onClick={() => {
            generatePassword(checkboxData, length);
          }}
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}
