import React from "react";
import { Link } from "react-router-dom";
const styles = {
  container: {
    padding: "30px",
    border: "2px solid #007bff",
    borderRadius: "12px",
    margin: "20px auto",
    maxWidth: "900px",
    backgroundColor: "#f8f9fa",
    boxShadow: "0 4px 6px rgba(0, 123, 255, 0.1)",
    textAlign: "left" as const,
    position: "relative" as const,
    lineHeight: "1.6",
  },
  header: {
    color: "#007bff",
    borderBottom: "2px solid #007bff",
    paddingBottom: "10px",
    marginBottom: "20px",
    marginTop: "40px",
  },
  backButton: {
    position: "absolute" as const,
    top: "15px",
    left: "20px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "5px",
    padding: "8px 12px",
    cursor: "pointer",
    textDecoration: "none",
    fontSize: "14px",
    transition: "background-color 0.3s",
  },
  closeButton: {
    position: "absolute" as const,
    top: "15px",
    right: "20px",
    background: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "30px",
    height: "30px",
    cursor: "pointer",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  heroImage: {
    width: "100%",
    maxWidth: "600px",
    height: "auto",
    borderRadius: "8px",
    margin: "20px auto",
    display: "block",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  section: {
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "1.4em",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#2c3e50",
  },
  codeBlock: {
    backgroundColor: "#2d3748",
    color: "#e2e8f0",
    padding: "20px",
    borderRadius: "8px",
    fontFamily: 'Consolas, Monaco, "Courier New", monospace',
    fontSize: "14px",
    margin: "15px 0",
    border: "1px solid #4a5568",
    overflow: "auto",
  },
  comparisonTable: {
    width: "100%",
    borderCollapse: "collapse" as const,
    margin: "20px 0",
    fontSize: "14px",
  },
  tableHeader: {
    backgroundColor: "#007bff",
    color: "white",
    padding: "12px",
    textAlign: "left" as const,
    fontWeight: "bold",
  },
  tableCell: {
    padding: "12px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
  },
  highlightBox: {
    backgroundColor: "#e8f5e8",
    border: "1px solid #4caf50",
    borderRadius: "6px",
    padding: "15px",
    margin: "15px 0",
  },
  benefitsList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
    margin: "20px 0",
  },
  benefitItem: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #e0e0e0",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
} as const;

const ReactComponent: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 Component in React</h1>

      {/* Hero Image - Only if the image exists */}
    

      <div>
        🧱 Component (কম্পোনেন্ট) কী? Component হলো React-এর একটি ছোট ইউনিট বা ব্লক, যা একটি নির্দিষ্ট UI অংশ তৈরি করে। আপনি একটা ওয়েবসাইটকে অনেকগুলো
        ছোট ছোট component-এ ভাগ করতে পারেন, যেমন: হেডার (Header) মেনু (Menu) বাটন (Button) প্রোফাইল কার্ড (Profile Card) প্রতিটা Component আলাদা ভাবে
        কাজ করে এবং চাইলে পুনঃব্যবহার করা যায়। 📌 সহজ ভাষায়: Component মানে হলো UI-এর একেকটা ইট, যেগুলো দিয়ে পুরো অ্যাপ বানানো হয়। 🧳 Props
        (Properties) কী? Props হলো Component-এর কাছে তথ্য (data) পাঠানোর মাধ্যম। যেমন ধরুন, আপনি একটি প্রোফাইল কম্পোনেন্ট বানালেন। এখন প্রতিবার অন্য
        ইউজারের নাম, বর্ণনা, বা ছবি দেখাতে চাইলে এই ডেটাগুলো আপনি props দিয়ে পাঠাবেন। 📌 Props এমন একটি মাধ্যম যা দিয়ে Parent Component → Child
        Component এ ডেটা পাঠানো হয়। 🎯 Component এবং Props একসাথে কীভাবে কাজ করে? ধরুন, আপনার কাছে একটি Card নামে component আছে। আপনি এই Card-এ
        বিভিন্ন তথ্য যেমন নাম, ছবি, বর্ণনা দিতে চান — প্রতিবার আলাদা আলাদা ডেটা দিতে হলে আপনি Props ব্যবহার করবেন। 👉 একবার কম্পোনেন্ট বানিয়ে আপনি
        বারবার ব্যবহার করতে পারবেন — শুধু আলাদা আলাদা props পাঠিয়ে। 📚 উপসংহার বিষয় Component Props অর্থ UI এর ছোট ছোট অংশ Component-এ ডেটা পাঠানোর
        উপায় ব্যবহার UI ভাগ করে গঠিত করে Parent থেকে Child-এ ডেটা পাঠায় বৈশিষ্ট্য পুনঃব্যবহারযোগ্য শুধুমাত্র পড়া যায় (read-only) সম্পর্ক Props ছাড়া
        Component সাধারণত নির্দিষ্ট থাকে Props দিয়ে Component কে dynamic বানানো যায় 🔄 সহজ উদাহরণ দিয়ে ভাবুন: Component = ফটো ফ্রেম Props = ফ্রেমের
        ভেতরে রাখা ছবি আপনি একবার ফটো ফ্রেম তৈরি করলেন, এখন তার মধ্যে যেকোনো ছবি রেখে দেখাতে পারেন — মানে হচ্ছে, ফ্রেম একই থাকবে (component), শুধু
        ছবিটা পাল্টাবে (props)।
      </div>
      <br />
    <div style={styles.section}>
        <div style={styles.sectionTitle}>🔄 Lifecycle Hooks (লাইফসাইকেল হুক) কী?</div>
        <div>
            React-এ Lifecycle Hooks বা Component Lifecycle হলো এমন কিছু ধাপ, যেখানে একটি কম্পোনেন্ট তৈরি হওয়া থেকে শুরু করে ধ্বংস হওয়া (destroyed/unmounted) পর্যন্ত বিভিন্ন পর্যায়ে পৌঁছে। এই প্রতিটি পর্যায়ে আপনি কিছু নির্দিষ্ট কাজ করতে পারেন, যেমন — API কল করা, ডেটা ফেচ করা, ক্লিনআপ করা ইত্যাদি।
            <br /><br />
            <b>Component Lifecycle-এর ৩টি প্রধান পর্যায়:</b>
            <ul>
                <li><b>Mounting</b> (প্রথমবার DOM-এ যোগ হওয়া)</li>
                <li><b>Updating</b> (স্টেট বা প্রপস বদলানো)</li>
                <li><b>Unmounting</b> (DOM থেকে সরিয়ে ফেলা)</li>
            </ul>
            <div style={styles.highlightBox}>
                <b>Lifecycle Hooks গুলো কী কী?</b>
                <ul>
                    <li>Mounting Phase – <b>constructor</b> (class), <b>componentDidMount</b> (class), <b>useEffect(() =&gt; { }, [])</b> (function)</li>
                    <li>Updating Phase – <b>componentDidUpdate</b> (class), <b>useEffect(() =&gt; {'....'}, [dependency])</b> (function)</li>
                    <li>Unmounting Phase – <b>componentWillUnmount</b> (class), <b>useEffect এর return ফাংশন</b> (function)</li>
                </ul>
                <b>👉 কখন কী ব্যবহার করবেন?</b>
                <ul>
                    <li>Mounting: API call, initial setup</li>
                    <li>Updating: ডেটা ফেচ, রি-রেন্ডার ডিপেন্ডেন্ট কাজ</li>
                    <li>Unmounting: Cleanup, event বন্ধ</li>
                </ul>
            </div>
            <div style={styles.codeBlock}>
                {/* Functional Component-এ Lifecycle Example */}
                {`import React, { useEffect, useState } from "react";

    function ExampleComponent() {
        const [count, setCount] = useState(0);

        // Mounting: প্রথমবার চালু হলে
        useEffect(() => {
            console.log("Component Mounted!");
            // Unmounting: component বন্ধ হলে
            return () => {
                console.log("Component Unmounted!");
            };
        }, []);

        // Updating: count পরিবর্তন হলে
        useEffect(() => {
            console.log("Count updated:", count);
        }, [count]);

        return (
            <div>
                <p>Count: {count}</p>
                <button onClick={() => setCount(count + 1)}>Increase</button>
            </div>
        );
    }`}
            </div>
            <div style={styles.highlightBox}>
                <b>🧾 গল্প দিয়ে মনে রাখুন:</b><br />
                ধরুন আপনি একটি ঘরে ঢুকলেন (Mounting) → ঘরের ভিতরে কিছু কাজ করলেন, জিনিসপত্র বদলালেন (Updating) → শেষে ঘর থেকে বের হলেন, সব গুছিয়ে রেখে গেলেন (Unmounting)।<br />
                React এর component lifecycle ঠিক এই রকম।
            </div>
        </div>
    </div>
    {/* Hidden comment toggle example */}
    <details style={{ marginBottom: "20px" }}>
      <summary style={{ cursor: "pointer", fontWeight: "bold", color: "#007bff" }}>
        🔍 Class vs Functional Component পার্থক্য (Click to show/hide)
      </summary>
      <div style={styles.section}>
        React এ কম্পোনেন্ট তৈরি করার দুটি প্রধান উপায় আছে:

        ✅ Class Component
        ✅ Functional Component

        নিচে বাংলায় তাদের মধ্যে পার্থক্য ব্যাখ্যা করা হলো।

        🔍 পার্থক্য: Class Component vs Functional Component
        <table style={styles.comparisonTable}>
        <thead>
          <tr>
            <th style={styles.tableHeader}>বিষয়</th>
            <th style={styles.tableHeader}>Class Component</th>
            <th style={styles.tableHeader}>Functional Component</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={styles.tableCell}>🎯 ভিত্তি</td>
            <td style={styles.tableCell}>JavaScript Class</td>
            <td style={styles.tableCell}>JavaScript Function</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>📦 Syntax</td>
            <td style={styles.tableCell}>class MyComponent extends React.Component</td>
            <td style={styles.tableCell}>function MyComponent() বা const MyComponent = () =&gt; {'{}'}</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>📥 Props ব্যবহারে</td>
            <td style={styles.tableCell}>this.props</td>
            <td style={styles.tableCell}>সরাসরি props</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>📈 State ব্যবহারে</td>
            <td style={styles.tableCell}>this.state এবং this.setState()</td>
            <td style={styles.tableCell}>useState() hook</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>🔄 Lifecycle method</td>
            <td style={styles.tableCell}>componentDidMount, componentDidUpdate, componentWillUnmount</td>
            <td style={styles.tableCell}>useEffect() hook</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>⚡ Performance</td>
            <td style={styles.tableCell}>কিছুটা ভারী (boilerplate বেশি)</td>
            <td style={styles.tableCell}>হালকা ও দ্রুত</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>🧠 সহজবোধ্যতা</td>
            <td style={styles.tableCell}>একটু জটিল (this, constructor ইত্যাদি)</td>
            <td style={styles.tableCell}>খুব সহজ ও ক্লিন কোড</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>🔗 Hook ব্যবহার</td>
            <td style={styles.tableCell}>সম্ভব নয়</td>
            <td style={styles.tableCell}>সম্ভব এবং খুব কার্যকর</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>🔄 Re-render control</td>
            <td style={styles.tableCell}>জটিল</td>
            <td style={styles.tableCell}>সহজ ও নির্ভরযোগ্য</td>
          </tr>
          <tr>
            <td style={styles.tableCell}>📚 কোডের দৈর্ঘ্য</td>
            <td style={styles.tableCell}>বেশি</td>
            <td style={styles.tableCell}>কম ও পরিষ্কার</td>
          </tr>
        </tbody>
        </table>

        📌 সহজ ভাষায় পার্থক্য:
        <br />
        Class Component পুরনো স্টাইল, যেখানে class, this, ও lifecycle method ব্যবহার করতে হয়।
        <br />
        Functional Component নতুন ও সহজ পদ্ধতি, যেখানে আপনি useState, useEffect ইত্যাদি Hooks ব্যবহার করে স্টেট ও লাইফসাইকেল ম্যানেজ করতে পারেন।
        <br /><br />
        🧠 কখন কোনটা ব্যবহার করবেন?
        <br />
        <ul>
        <li>সহজ এবং পরিষ্কার কোড — <b>Functional Component</b></li>
        <li>পুরনো প্রজেক্টে কাজ করছেন — <b>Class Component</b> (যদি দরকার হয়)</li>
        <li>React Hooks ব্যবহার করতে চান — <b>Functional Component</b></li>
        </ul>
        ✅ উপসংহার:
        <br />
        বর্তমানে React কমিউনিটি Functional Component + Hooks ব্যবহারকেই বেশি পছন্দ করে, কারণ এটি কোড ছোট, পারফর্মেন্স ভালো এবং বুঝতে সহজ।
      </div>
    </details>
    </div>
  );
};

export default ReactComponent;
