import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const topicStyle: React.CSSProperties = {
    display: 'inline-block',
    margin: '5px',
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    textDecoration: 'none',
    transition: 'background-color 0.3s'
  };

  return (
    <div>
      <h1>Welcome to My React App</h1>
      <div style={{ margin: '20px 0', lineHeight: '50px' }}>
        <Link to="/virtual-dom" style={topicStyle}>Virtual DOM</Link>
        <Link to="/react-components" style={topicStyle}>React Components</Link>
        <Link to="/react-state" style={topicStyle}>State </Link>
        <Link to="/react-event-handling" style={topicStyle}>Event Handling </Link>
        <Link to="/composition-vs-inheritance" style={topicStyle}> Composition vs Inheritance </Link>
        <Link to="/higher-order-components" style={topicStyle}> Higher Order Components </Link>
        <Link to="/react-render-props" style={topicStyle}> React Render Props </Link>
        <Link to="/react-context-api" style={topicStyle}> React Context API </Link>
        <Link to="/react-hooks" style={topicStyle}> React Hooks </Link>
        <Link to="/redux-toolkit" style={topicStyle}> Redux Toolkit </Link>

      </div>
    </div>
  );
};

export default Home;
