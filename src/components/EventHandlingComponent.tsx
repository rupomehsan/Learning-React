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

const EventHandlingComponent: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 React Event Handling</h1>

      {/* Hero Image - Only if the image exists */}
      <div>
        React-এ Event Handling মানে হলো — ইউজারের কোনো ক্লিক, টাইপ, হোভার বা সাবমিট করার মতো একশন ধরার এবং তার উপর নির্দিষ্ট কাজ করার পদ্ধতি। 🎯 Event
        Handling কী? Event Handling হচ্ছে সেই প্রক্রিয়া, যার মাধ্যমে React আপনার component-এ ইউজারের একশন গুলোকে (যেমন button এ click, input এ টাইপ
        করা) “শোনে” এবং তার response দেয়। 📌 উদাহরণস্বরূপ: বাটনে ক্লিক করলেই কোনো কাজ হওয়া ইনপুট ফিল্ডে কিছু টাইপ করলে স্টেট আপডেট হওয়া ফর্ম সাবমিট
        করলে সাবমিশন প্রসেস শুরু হওয়া 🧠 React-এ Event Handling এর বৈশিষ্ট্য বিষয় ব্যাখ্যা 📛 নাম React-এ camelCase (onClick, onChange) ব্যবহৃত হয় 🎯
        পদ্ধতি Event handler হিসেবে একটি ফাংশন দেওয়া হয় 🚫 Prevent default preventDefault() ব্যবহার করা হয় default আচরণ থামাতে 🔁 Single-direction
        Events শুধু top-down ডেটা নিয়ে কাজ করে 📌 গুরুত্বপূর্ণ কিছু ইভেন্ট Event ব্যবহার onClick ক্লিক করলে onChange ইনপুটের মান বদলালে onSubmit ফর্ম
        সাবমিট করলে onMouseOver মাউস উপরে গেলে onKeyDown কীবোর্ড কী চাপলে 🧾 বাস্তব উদাহরণ (কোড ছাড়াই): 🎈 ১. বাটনে ক্লিক: একটি বাটন ক্লিক করলে আপনি
        স্টেট বাড়াতে পারেন। 🎈 ২. ইনপুট ফিল্ডে টাইপ: ইউজার যেটা টাইপ করছে সেটা লাইভ দেখাতে পারেন। 🎈 ৩. ফর্ম সাবমিট: ফর্ম সাবমিটের সময় onSubmit
        ব্যবহার করে API-তে ডেটা পাঠাতে পারেন। 🛠️ মনে রাখার নিয়ম: সব event শুরু হয় on দিয়ে — যেমন onClick, onChange সব event-এ একটি callback function
        দেওয়া হয় আপনি চাইলে সেই function-এ preventDefault() ব্যবহার করে default আচরণ থামাতে পারেন (যেমন ফর্ম রিফ্রেশ না করা) 🧾 উদাহরণ ছাড়া একটা গল্প:
        ধরুন আপনি একটি দরজার সামনে দাঁড়িয়ে আছেন (React Component)। কেউ যদি দরজার বেল চাপে (onClick), তখন আপনি দরজাটা খুলবেন। এই “বেল চাপা” হলো event,
        আর “দরজা খোলা” হলো event handler function এর কাজ। 📚 উপসংহার বিষয় ব্যাখ্যা Event Handling ইউজারের action এর response তৈরি দরকার হয় যখন বাটনে
        ক্লিক, ইনপুটে টাইপ, ফর্ম সাবমিট ইত্যাদি React বৈশিষ্ট্য camelCase নাম, function handle করে, preventDefault করা যায়
      </div>
    </div>
  );
};

export default EventHandlingComponent;
