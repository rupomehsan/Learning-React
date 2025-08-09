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

const StateCompoent: React.FC = () => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>

      {/* Header */}
      <h1 style={styles.header}>🌐 State in React</h1>

      {/* Hero Image - Only if the image exists */}
      <div>
        React-এ state একটি গুরুত্বপূর্ণ ধারণা। নিচে বাংলায় সহজভাবে ব্যাখ্যা করছি: 🧠 State কী? State হচ্ছে একটি component-এর নিজস্ব ডেটা ভাণ্ডার, যা
        সময়ের সাথে পরিবর্তিত হতে পারে এবং এই পরিবর্তনের ভিত্তিতে UI আপডেট হয়। 📌 সহজ ভাষায়, state মানে হলো – Component-এর ভিতরে রাখা পরিবর্তনযোগ্য
        (changeable) ডেটা। 🎯 State কেন দরকার? যখন আপনার ওয়েব অ্যাপে এমন কিছু থাকে যেটা ইউজারের একশন বা সময়ের সাথে পরিবর্তন হয়, তখন সেই পরিবর্তিত তথ্য
        track করার জন্য state ব্যবহার হয়। উদাহরণ: কাউন্টার বাড়ানো বা কমানো ইউজারের ইনপুট সংরক্ষণ কোন বাটন ক্লিক করা হয়েছে তা জানা লোডিং/লোডেড
        স্ট্যাটাস রাখা 🔄 State এর বৈশিষ্ট্য বৈশিষ্ট্য ব্যাখ্যা পরিবর্তনযোগ্য Props এর মতো নয়, আপনি state পরিবর্তন করতে পারেন Component নির্ভর প্রতিটি
        component এর নিজস্ব state থাকে UI নিয়ন্ত্রণ করে State বদলালে UI আপডেট হয় Internal Data Component-এর ভিতরে ব্যবহৃত হয় 🆚 State vs Props বিষয়
        State Props পরিবর্তনযোগ্য? ✅ হ্যাঁ ❌ না (read-only) কোথায় সংরক্ষিত? Component-এর ভিতরে Parent থেকে Component-এ আসে কে পরিবর্তন করে?
        Component নিজেই Parent component 🔧 Function Component-এ কিভাবে state ব্যবহৃত হয়? React এর Hooks (বিশেষ করে useState) ব্যবহারের মাধ্যমে আপনি
        Function Component-এ state ব্যবহার করতে পারেন। 🗒️ যদিও এখানে কোড দিচ্ছি না, কিন্তু মনে রাখুন: useState() হলো সেই hook যেটা state তৈরি করে আপনি
        একটা ভ্যারিয়েবল এবং সেটার আপডেট ফাংশন পান যখনই state আপডেট হয়, component আবার render হয় 📦 Class Component-এ কিভাবে ব্যবহৃত হয়? Class
        Component-এ state ব্যবহার হয়: this.state দিয়ে স্টেট ডিফাইন করা হয় this.setState() দিয়ে আপডেট করা হয় কিন্তু এখন সাধারণত function component এবং
        useState() ব্যবহার করাই standard। 🧾 উদাহরণ ছাড়া বাস্তব জীবনের অনুপ্রেক্ষিত: 🧺 ধরুন আপনি একটা ঝুড়িতে আপেল রাখছেন। এই ঝুড়ির ভিতরে আপেলের
        সংখ্যা পরিবর্তন হচ্ছে – কখনো একটা কমছে, কখনো বাড়ছে। এই ঝুড়ির ভিতরে আপেলের সংখ্যা হলো আপনার component-এর state। 📝 উপসংহার বিষয় ব্যাখ্যা কি
        Component-এর নিজস্ব পরিবর্তনশীল ডেটা কোথায় ব্যবহৃত Component-এর ভিতরে কেন দরকার Dynamic UI তৈরি করার জন্য পরিবর্তন হলে Component আবার render
        হয়
      </div>
    </div>
  );
};

export default StateCompoent;
