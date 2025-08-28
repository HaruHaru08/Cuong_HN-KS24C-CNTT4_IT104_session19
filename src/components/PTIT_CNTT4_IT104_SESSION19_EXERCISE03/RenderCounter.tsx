import React, { useRef, useState } from "react";

export default function RenderCounter() {
  const [inputValue, setInputValue] = useState("");
  const ref = useRef(0);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    ref.current++;
  };
  return (
    <div>
      <h1>Component Render Counter</h1>
      <label htmlFor="">Input:</label>
      <input type="text" onChange={handleChange} value={inputValue} />
      <p>Component da reder: {ref.current}</p>
    </div>
  );
}
