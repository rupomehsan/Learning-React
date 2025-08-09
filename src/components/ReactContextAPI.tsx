import React from "react";
import { Link } from "react-router-dom";
import { ThemeProvider } from "./ContextApi/ThemeContext";

import ThemedButton from "./ContextApi/ThemedButton";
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

const ReactContextAPI: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 Context API in React</h1>

      {/* Hero Image - Only if the image exists */}

      <div>
        ঠিক আছে — এখন আমি আপনাকে React Context API সম্পর্কে পূর্ণ ব্যাখ্যা দেবো, যাতে আপনি সহজেই বুঝতে পারেন। 🧩 React Context API কী? React Context
        API হল এমন একটি সিস্টেম যা কম্পোনেন্টগুলোর মধ্যে ডাটা শেয়ার করতে দেয়, props drilling ছাড়া। 📌 Props drilling মানে — ডাটা শেয়ার করার জন্য
        মধ্যবর্তী প্রতিটি কম্পোনেন্টে অযথা props পাঠানো। 📖 কেন ব্যবহার করা হয়? Props drilling এড়াতে Global state বা theme, language, authentication
        info এর মতো ডাটা শেয়ার করতে Redux-এর মতো বড় লাইব্রেরি ছাড়াই ছোট/মাঝারি state management এর জন্য 🏗 মূল অংশগুলো React.createContext() –
        Context তৈরি করে। Provider – Context value supply করে (ডাটা দেয়)। Consumer – Context value ব্যবহার করে (ডাটা নেয়)। useContext Hook –
        Functional component এ context value পাওয়ার শর্টকাট। 📦 Context API কাজের ধাপ Context তৈরি করা Provider দিয়ে value পাঠানো Consumer বা
        useContext দিয়ে value নেওয়া 🖼 উদাহরণ (কোড ছাড়া ব্যাখ্যা) ধরুন আপনার একটি থিম সিস্টেম আছে — লাইট ও ডার্ক। আপনি ThemeContext তৈরি করলেন। App
        কম্পোনেন্টের উপরে ThemeContext.Provider দিয়ে theme পাঠালেন। যেকোনো child কম্পোনেন্ট theme সরাসরি useContext দিয়ে পেয়ে গেলো। এইভাবে props
        drilling এড়ানো গেলো। 🔍 বাস্তব জীবনের ব্যবহার Theme পরিবর্তন (Light/Dark mode) Authentication data (current user info) Language/Translation
        settings Global settings বা configuration
      </div>
      <br />
      <div>
        <ThemeProvider>
          <div style={{ padding: "50px", textAlign: "center" }}>
            <h1>React Context API Example</h1>
            <ThemedButton />
          </div>
        </ThemeProvider>
      </div>
    </div>
  );
};

export default ReactContextAPI;
