import React from "react";
import { Link } from "react-router-dom";
import ClickCounter from "./ClickCounter";
import HoverCounter from "./HoverCounter";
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

const HigherOrderComponents: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 Higher Order Components</h1>

      {/* Hero Image - Only if the image exists */}
      <div>
        React-এ Higher Order Component (HOC) একটি উন্নত কনসেপ্ট, যা মূলত Component reuse করার জন্য ব্যবহৃত হয়। নিচে বাংলায় সহজ ভাষায় HOC (Higher Order
        Component) নিয়ে পূর্ণ ব্যাখ্যা দেওয়া হলো — কোড ছাড়াই। 🧠 Higher Order Component (HOC) কী? HOC হলো একটি ফাংশন, যা একটি Component কে ইনপুট
        হিসেবে নেয় এবং নতুন একটি Component রিটার্ন করে — যার মধ্যে অতিরিক্ত সুবিধা বা behavior থাকে। 📌 সংজ্ঞা: “A Higher Order Component is a
        function that takes a component and returns a new component.” 🧾 সহজ উদাহরণ দিয়ে বোঝা: ধরুন, আপনি এমন একটি কম্পোনেন্ট বানাতে চান যেটা loading
        spinner দেখায় যখন ডেটা আসছে না, আর ডেটা এলে মূল UI দেখায়। এটা আপনি অনেক Component-এ বারবার করতে পারেন, অথবা একটি HOC বানিয়ে সব Component-এ
        reuse করতে পারেন। 🎯 HOC কেন ব্যবহার করা হয়? ✅ কোড রিইউজ (reusability) ✅ Logic separation ✅ Cross-cutting concerns handle করা (e.g. auth,
        loading, error, logging) ✅ Props manipulate করা ✅ Wrapper Component হিসেবে কাজ করে 🔁 Higher Order Component কী করে? একটি Component নেয় তার
        মধ্যে কিছু অতিরিক্ত লজিক/props যোগ করে এবং নতুন একটি Enhanced Component তৈরি করে 📌 HOC মূল Component কে পরিবর্তন করে না, বরং wrap করে নতুন
        feature যোগ করে। 🛠️ HOC কোথায় ব্যবহার হয়? কাজ উদাহরণ Authentication ইউজার লগইন না থাকলে redirect করা Loader Handling ডেটা না আসা পর্যন্ত
        loading spinner দেখানো Access Control কে কোন কম্পোনেন্ট দেখতে পাবে সেটা নির্ধারণ করা Logging/Analytics যখনই component render হয়, লগ রাখা Error
        Handling Component এ error হলে fallback UI দেখানো 🧾 বাস্তব জীবনের উদাহরণ: ধরুন, আপনার কাছে একটি মোবাইল আছে (Component)। আপনি যখন সেটিতে একটি
        কভার (HOC) পরিয়ে দেন, তখন সেটি আরও ফিচার বা সুরক্ষা পায় — যেমন গ্রিপ, ডিজাইন, প্রটেকশন। মোবাইল সেই মোবাইলই থাকে, কিন্তু কভার যুক্ত হওয়ায় সেটির
        ব্যবহার আরও উন্নত হয়। React-এর HOC ও একইভাবে কাজ করে। ✅ HOC এর সুবিধা সুবিধা ব্যাখ্যা Reusable logic যেকোনো Component-এ একই logic ব্যবহার করা
        যায় Clean code Component গুলোকে ছোট ও সুনির্দিষ্ট রাখা যায় Decoupling UI এবং Logic আলাদা করা যায় ⚠️ কিছু সতর্কতা সতর্কতা ব্যাখ্যা Naming
        conflict Wrapped Component এর props overwrite হয়ে যেতে পারে Debugging কঠিন Component tree বড় হয় Nesting সমস্যা Nested HOC গুলোর নাম খুঁজে বের
        করা কঠিন হতে পারে 📚 উপসংহার: বিষয় ব্যাখ্যা কি Component enhance করার ফাংশন কিভাবে কাজ করে একটি Component নেয়, নতুন ফিচার যোগ করে, নতুন
        Component রিটার্ন করে কোথায় দরকার Auth, Loader, Logging, Props inject করার জন্য কোডে প্রভাব মূল Component অপরিবর্তিত থাকে
      </div>

      <div>
        <h1>Example</h1>
        <ClickCounter  />
        <HoverCounter />
      </div>
    </div>
  );
};

export default HigherOrderComponents;
