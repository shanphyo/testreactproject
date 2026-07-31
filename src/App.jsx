import { useState } from "react";

function App() {
  const [inputText, setInputText] = useState("");//Ei thinzar
  const [displayText, setDisplayText] = useState("");

  const handleClick = () => {
    setInputText(3+4);
    setDisplayText(inputText || "Hello");
  };

  return (
    <div>
      <h1>{displayText}</h1>
      <p>This is my React application</p>
      <input
        type="text"
        placeholder="Enter text"
        onChange={(e) => setInputText(e.target.value)}
        value={inputText}
      />
      <button onClick={handleClick}>Display Text</button>
    </div>
  );
}

export default App;