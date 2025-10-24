import React from "react";

const ColorDisplay = ({ rgbString, hexColor }) => {
  return (
    <div style={styles.container}>
      <p>RGB: {rgbString}</p>
      <p>HEX: {hexColor}</p>
      <div
        style={{
          ...styles.colorBox,
          backgroundColor: rgbString,
        }}
      ></div>
    </div>
  );
};

const styles = {
  container: {
    marginTop: "15px",
  },
  colorBox: {
    width: "100%",
    height: "80px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    marginTop: "10px",
  },
};

export default ColorDisplay;
