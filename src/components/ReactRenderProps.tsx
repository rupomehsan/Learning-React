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

const ReactRenderProps: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 ReactRenderProps</h1>

      {/* Hero Image - Only if the image exists */}

      <div>
        🎯 Render Props কী? React-এ Render Props হলো এমন একটি প্যাটার্ন, যেখানে একটি কম্পোনেন্টের মধ্যে function type prop পাস করা হয়, এবং সেই ফাংশনের
        মাধ্যমে ডাটা বা UI রেন্ডার কন্ট্রোল করা হয়। অর্থাৎ, Render Props আপনাকে একটি কম্পোনেন্টের ভেতরের ডাটা বা লজিক অন্য জায়গা থেকে কাস্টমাইজ করে
        রেন্ডার করার সুযোগ দেয়। 🛠 কেন ব্যবহার করা হয়? Code Reuse: একই লজিক বারবার না লিখে, একটি কম্পোনেন্ট থেকে অন্য জায়গায় পুনঃব্যবহার করা যায়। UI
        কাস্টমাইজেশন: একই কম্পোনেন্ট থেকে বিভিন্ন ধরনের UI রেন্ডার করা সম্ভব হয়। Separation of Concerns: লজিক এবং UI আলাদা রাখা যায়। 📦 কিভাবে কাজ
        করে? (কনসেপ্ট অনুযায়ী) একটি কম্পোনেন্টে একটি prop পাঠানো হয়, যা আসলে একটি ফাংশন। সেই ফাংশনের মাধ্যমে কম্পোনেন্টের ভেতরের ডাটা বাইরে পাঠানো
        হয়। বাইরে থেকে সেই ফাংশন নির্ধারণ করে কীভাবে UI রেন্ডার হবে। 📌 উদাহরণ (কোড ছাড়া ব্যাখ্যা) ধরুন: আমাদের একটি MouseTracker নামের কম্পোনেন্ট
        আছে, যা মাউসের অবস্থান ট্র্যাক করে। এখন আমরা চাই কখনো মাউস পজিশন টেক্সট আকারে দেখাবো, কখনো গ্রাফিক্স আকারে দেখাবো। MouseTracker কম্পোনেন্ট
        মাউস পজিশন ট্র্যাক করবে, কিন্তু UI কীভাবে দেখাবে সেটা Render Props এর মাধ্যমে বাইরের থেকে নির্ধারণ করা হবে। 🔍 Render Props vs HOC বিষয় Render
        Props HOC (Higher Order Component) কিভাবে কাজ করে একটি ফাংশন prop এর মাধ্যমে একটি কম্পোনেন্টকে র‍্যাপ করে নমনীয়তা বেশি মাঝারি কোড পড়া সহজ
        তুলনামূলকভাবে সহজ কিছু ক্ষেত্রে জটিল হতে পারে Hooks এর বিকল্প হ্যাঁ আংশিকভাবে 💡 React-এর আধুনিক প্রজেক্টে Render Props কম ব্যবহার হয়, কারণ
        Hooks দিয়ে একই জিনিস আরও সহজে করা যায়, তবে এটি একটি গুরুত্বপূর্ণ কনসেপ্ট। আপনি চাইলে আমি এখন Render Props + HOC + Hooks এর মধ্যে সম্পূর্ণ
        তুলনা টেবিল আকারে বানিয়ে দিতে পারি, যাতে একসাথে বোঝা যায়। আপনি কি সেটা চান?
      </div>
    </div>
  );
};

export default ReactRenderProps;
