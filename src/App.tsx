// src/App.tsx
import { useState } from "react";

type Box = {
  id: number;
  top: number;
  left: number;
  size: number;
  color: string;
};

function randomColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
}

function randomPosition(max: number) {
  return Math.floor(Math.random() * max);
}

function randomSize() {
  return 30 + Math.floor(Math.random() * 70);
}

function App() {
  const [boxes, setBoxes] = useState<Box[]>(
    Array.from({ length: 10 }, (_, i) => ({
      id: i,
      top: randomPosition(500),
      left: randomPosition(800),
      size: randomSize(),
      color: randomColor(),
    }))
  );

  const handleClick = (id: number) => {
    setBoxes((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              top: randomPosition(500),
              left: randomPosition(800),
              size: randomSize(),
              color: randomColor(),
            }
          : b
      )
    );
  };

  return (
    <div style={{ position: "relative", width: "100vw", height: "100vh" }}>
      {boxes.map((b) => (
        <div
          key={b.id}
          onClick={() => handleClick(b.id)}
          style={{
            position: "absolute",
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            backgroundColor: b.color,
            cursor: "pointer",
            borderRadius: "8px",
          }}
        ></div>
      ))}
    </div>
  );
}

export default App;