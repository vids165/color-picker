import { useState } from "react";

function App() {
  const [color, setColor] = useState("#ffffff");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  const textColor = color === "#000000" ? "white" : "black";

  return (
    <div className="container"
         style={{background: color,
          color: textColor
         }}
    >
      <h1>Color Picker</h1>
      

      <div className="color-box">
        <h2>Selected Color</h2>
       

        <p>{color}</p>
      </div>

      <input type="color"
             value={color}
             onChange={handleColorChange}
      />
    </div>
  );
}

export default App;