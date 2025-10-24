import React, { useState } from "react";
import RGBSlider from "./RGBSlider";
import ColorDisplay from "./ColorDisplay";

const ColorPicker = () => {

  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);

 
  const rgbString = `rgb(${red}, ${green}, ${blue})`;


  function toHex(r, g, b){
    const hex = (value) => value.toString(16).padStart(2, "0").toUpperCase();
    return `#${hex(r)}${hex(g)}${hex(b)}`;
  };
  const hexColor = toHex(red, green, blue);

 
  const copyToClipboard = () => {
    navigator.clipboard.writeText(hexColor);
    
  };

  return (
    <div style={styles.container}>
      <h2>Color Picker</h2>

     
      <RGBSlider label="Red" value={red} setValue={setRed} color="red" />
      <RGBSlider label="Green" value={green} setValue={setGreen} color="green" />
      <RGBSlider label="Blue" value={blue} setValue={setBlue} color="blue" />

      <ColorDisplay rgbString={rgbString} hexColor={hexColor} />

      <button onClick={copyToClipboard} style={styles.button}>
        Copy HEX
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "2px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
    backgroundColor: "#fdfdfd",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    marginTop: "10px",
    padding: "8px 16px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#333",
    color: "white",
    cursor: "pointer",
  },
};

export default ColorPicker;
