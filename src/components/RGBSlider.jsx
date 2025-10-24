import React from "react";

const RGBSlider = ({ label, value, setValue, color }) => {
  return (
    <div style={styles.container}>
      <label>
        <strong style={{ color }}>{label}:</strong> [{value}]
      </label>
      <input
        type="range"
        min="0"
        max="255"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        style={{ ...styles.slider, accentColor: color }}
      />
    </div>
  );
};

const styles = {
  container: {
    margin: "10px 0",
    textAlign: "left",
  },
  slider: {
    width: "100%",
  },
};

export default RGBSlider;
