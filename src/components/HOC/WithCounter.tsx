import React from "react";


interface WithCounterProps {
  count: number;
  incrementCount: () => void;
}

const withCounter = <P extends object>(OriginalComponent: React.ComponentType<P & WithCounterProps>): React.FC<P> => {
  const NewComponent: React.FC<P> = (props) => {
    const [count, setCount] = React.useState(0);

    const incrementCount = () => {
      setCount((prevCount) => prevCount + 1);
    };

    return <OriginalComponent {...props} count={count} incrementCount={incrementCount} />;
  };

  // ✅ This was missing - return the enhanced component
  return NewComponent;
};

export default withCounter;
