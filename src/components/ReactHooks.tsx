import React from "react";
import { Link } from "react-router-dom";
import { commonStyles } from "../styles/commonStyles";
import Main from "./Hooks/Main";

const ReactHooks: React.FC = () => {
  return (
    <div style={commonStyles.container}>
      {/* Navigation */}
      <Link to="/" style={commonStyles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={commonStyles.header}>🌐 ReactHooks </h1>

      {/* Content */}
      <div style={commonStyles.section}>
        <p>
          React Hooks হলো React-এর একটি ফিচার (React 16.8 থেকে), যা আপনাকে functional component-এ state, lifecycle method, 
          এবং অন্যান্য React ফিচার ব্যবহার করতে দেয় class component ছাড়াই।
        </p>
        
        <div style={commonStyles.highlightBox}>
          <strong>🔹 কেন দরকার?</strong><br/>
          React Hooks আসার আগে, state বা lifecycle method ব্যবহার করতে হলে Class Component লিখতে হতো। 
          Hooks এর মাধ্যমে Functional Component-ও এখন stateful হতে পারে এবং অনেক পরিষ্কার ও কমপ্যাক্ট কোড লেখা যায়।
        </div>

        <div style={commonStyles.section}>
          <h3 style={commonStyles.sectionTitle}>🔹 সাধারণত ব্যবহৃত Hooks</h3>
          
          <table style={commonStyles.comparisonTable}>
            <thead>
              <tr>
                <th style={commonStyles.tableHeader}>Hook</th>
                <th style={commonStyles.tableHeader}>কাজ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={commonStyles.tableCell}><strong>useState</strong></td>
                <td style={commonStyles.tableCell}>state তৈরি ও আপডেট করতে</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useEffect</strong></td>
                <td style={commonStyles.tableCell}>side effect (API call, event listener, data fetch) হ্যান্ডেল করতে</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useContext</strong></td>
                <td style={commonStyles.tableCell}>Context API এর ডাটা সরাসরি পেতে</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useReducer</strong></td>
                <td style={commonStyles.tableCell}>জটিল state management করতে (Redux-এর মতো)</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useRef</strong></td>
                <td style={commonStyles.tableCell}>DOM element বা mutable value রেফারেন্স রাখতে</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useMemo</strong></td>
                <td style={commonStyles.tableCell}>performance optimization এর জন্য memoized value রাখতে</td>
              </tr>
              <tr>
                <td style={commonStyles.tableCell}><strong>useCallback</strong></td>
                <td style={commonStyles.tableCell}>performance optimization এর জন্য memoized function রাখতে</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={commonStyles.highlightBox}>
          <strong>🔹 গুরুত্বপূর্ণ নিয়ম (Rules of Hooks)</strong><br/>
          • Hooks শুধু functional component বা custom hook এর ভেতর ব্যবহার করতে হবে।<br/>
          • Hooks সবসময় component-এর top-level এ কল করতে হবে (if, loop এর ভিতরে নয়)।<br/>
          • React function-এর বাইরে Hooks কল করা যাবে না।
        </div>
      </div>

      <img 
        src="./cbum.png" 
        style={commonStyles.heroImage} 
        alt="React Hooks" 
      />
      
      <div style={commonStyles.section}>
        <h3 style={commonStyles.sectionTitle}>Interactive Example</h3>
        <Main />
      </div>

      <img src="./hook.png" alt="" style={commonStyles.heroImage} />
    </div>
  );
};

export default ReactHooks;
