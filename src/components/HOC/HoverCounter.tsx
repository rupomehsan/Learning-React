import React from "react";
import WithCounter from "./WithCounter";
interface HoverCounterProps {
  count: number;
  incrementCount: () => void;
}
const HoverCounter: React.FC<HoverCounterProps> = ({ count, incrementCount }) => {
  return (
    <div onMouseOver={incrementCount}>
      <p>Hover count: {count}</p>
    </div>
  );
}

export default WithCounter(HoverCounter);
