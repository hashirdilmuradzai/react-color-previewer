import { useState } from "react";

function App() {
  const [color, setColor] = useState("");

  const colorHandle = (event) => {
    const colorInput = event.target.value;
    setColor(colorInput);
  };

  return (
    <div className="color-container">
      <h1>Color Previewer</h1>
      <form>
        <input
          type="text"
          onChange={colorHandle}
          placeholder="Enter your color"
        />
      </form>
      <div className="color-previewer" style={{ backgroundColor: color }}></div>
      <p>
        Selected color: <strong>"{color}"</strong>
      </p>
    </div>
  );
}

export default App;
