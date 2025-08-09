import React from "react";
import WithCounter from "./WithCounter";
interface ClickCounterProps {
  count: number;
  incrementCount: () => void;
}
const ClickCounter: React.FC<ClickCounterProps> = ({ count, incrementCount }) => {
  return (
    <div>
      <p>Click count: {count}</p>
      <button onClick={incrementCount}>Click me</button>
    </div>
  );
}

export default WithCounter(ClickCounter);
