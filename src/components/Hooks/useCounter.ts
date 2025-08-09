import { useReducer, useCallback } from 'react';

// Define action types
type IncrementAction = {
  type: "increment";
  payload: number;
};

type DecrementAction = {
  type: "decrement";
  payload: number;
};

type ResetAction = {
  type: "reset";
};

type CounterAction = IncrementAction | DecrementAction | ResetAction;

// Reducer function
const counterReducer = (state: number, action: CounterAction): number => {
  switch (action.type) {
    case "increment":
      return state + action.payload;
    case "decrement":
      return state - action.payload;
    case "reset":
      return 0;
    default:
      return state;
  }
};

// Custom hook
export const useCounter = (initialValue: number = 0) => {
  const [count, dispatch] = useReducer(counterReducer, initialValue);

  // Memoized action creators
  const increment = useCallback((value: number = 1) => {
    dispatch({ type: "increment", payload: value });
  }, []);

  const decrement = useCallback((value: number = 1) => {
    dispatch({ type: "decrement", payload: value });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  return {
    count,
    increment,
    decrement,
    reset,
  };
};
