import React from "react";
import { useCounter } from "./useCounter";
import { commonStyles } from "../../styles/commonStyles";
import GetPost from "./GetPost";


const ReactComponent: React.FC = () => {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <p style={{ color: "#007bff", fontSize: "18px", marginBottom: "15px" }}>
        useState, useEffect, useReducer Demo
      </p>
      
      <p style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>
        Current Count: {count}
      </p>
      
      <div style={{ marginBottom: "15px" }}>
        <button 
          onClick={() => increment(1)} 
          style={{...commonStyles.button, marginRight: "10px"}}
        >
          Increment by 1
        </button>
        <button 
          onClick={() => increment(5)} 
          style={commonStyles.button}
        >
          Increment by 5
        </button>
      </div>
      
      <div style={{ marginBottom: "15px" }}>
        <button 
          onClick={() => decrement(1)} 
          style={{...commonStyles.button, marginRight: "10px"}}
        >
          Decrement by 1
        </button>
        <button 
          onClick={() => decrement(5)} 
          style={commonStyles.button}
        >
          Decrement by 5
        </button>
      </div>
      
      <div>
        <button 
          onClick={reset} 
          style={commonStyles.buttonDanger}
        >
          Reset Counter
        </button>
      </div>
      <hr />

      <GetPost />

      <hr />

   

    </div>
  );
};

export default ReactComponent;
