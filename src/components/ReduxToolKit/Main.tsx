import React from "react";
import Counter from "./Counter";
import Stats from "./Stats";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { increment, decrement } from "../../feature/counter/CounterSlice";

const Main: React.FC = () => {
  const state = useSelector((state: any) => state.counter);
  const dispatch = useDispatch();

  const handleIncrement = (id: number) => {
    dispatch(increment(id));
  };

  const handleDecrement = (id: number) => {
    dispatch(decrement(id));
  };
  return (
    <div>
      <h2>Redux Toolkit Demo</h2>
      <p>This is a demo of Redux Toolkit features.</p>
      {state.map((item: any) => (
        <Counter
          key={item.id}
          count={item.count}
          increment={() => handleIncrement(item.id)}
          decrement={() => handleDecrement(item.id)}
        />
      ))}
      <Stats TotalCount={state.reduce((acc: number, item: any) => acc + item.count, 0)} />
    </div>
  );
};

export default Main;
