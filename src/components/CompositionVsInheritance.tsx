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
      <h1 style={styles.header}>🌐 Composition vs Inheritance</h1>

      {/* Hero Image - Only if the image exists */}
      <div>
        React-এ কোড রিইউজ বা পুনঃব্যবহারযোগ্যতা তৈরির জন্য দুইটি পদ্ধতি আছে: ✅ Composition (কম্পোজিশন) ❌ Inheritance (উত্তরাধিকার / ইনহেরিটেন্স)
        React এর মতে Composition , Inheritance অর্থাৎ কম্পোজিশনই শ্রেষ্ঠ উপায়। নিচে বাংলায় সহজভাবে দুটির মধ্যে পার্থক্য তুলে ধরা হলো। 📦 Composition
        কী? Composition মানে হলো — একাধিক component-কে একত্রে ব্যবহার করে একটি বড় component তৈরি করা। 📌 সহজ ভাষায়: ছোট ছোট কম্পোনেন্টগুলোকে জোড়া
        দিয়ে বড় একটি UI তৈরি করা। 🎯 React-এ এটা সবচেয়ে বেশি ব্যবহৃত হয় এবং অফিসিয়াল ডকুমেন্টেশনেও এটি রিকমেন্ডেড। ✅ উদাহরণ (কোড ছাড়া): আপনি আলাদা
        আলাদা Header, Sidebar, Content, Footer বানিয়ে সবগুলোকে Layout নামে একটি কম্পোনেন্টে রেখে দিবেন। এটিই হলো Composition। 👑 Inheritance কী?
        Inheritance মানে হলো — একটি class component অন্য একটি component থেকে extend করে তার behavior গ্রহণ করে। 📌 সহজ ভাষায়: Parent component-এর
        behavior Child component এর মধ্যে আসবে। 🎯 এটি Object-Oriented Programming এ বেশি ব্যবহৃত হয়, কিন্তু React এটিকে নিরুৎসাহিত করে। ❌ উদাহরণ
        (React-এ অপ্রয়োজনীয়): একটি AdminDashboard কম্পোনেন্ট Dashboard কম্পোনেন্টকে extends করছে — এটি inheritance। 🆚 তুলনা: Composition vs
        Inheritance বিষয় Composition Inheritance 📋 সংজ্ঞা Component গুলোকে একত্রে ব্যবহার Component extend করে একটি ক্লাস থেকে 🔄 পুনঃব্যবহারযোগ্যতা
        ✅ বেশি সহজ এবং ফ্লেক্সিবল ❌ কম ফ্লেক্সিবল ⚙️ React support ✅ সম্পূর্ণ সমর্থিত এবং রিকমেন্ডেড ❌ discouraged by React 🧠 বুঝতে সহজ ✅
        component isolation থাকে ❌ this, super ইত্যাদি জটিল করে তোলে 📚 উদাহরণ Layout, Slot, Child Props ব্যবহার Class extends Class 📣 React কেন
        Composition কে প্রাধান্য দেয়? এটি component isolation নিশ্চিত করে সহজে reuse & testable code তৈরি করা যায় Props & children এর মাধ্যমে
        flexibility তৈরি হয় DOM structure পরিষ্কার থাকে Maintenance সহজ হয় 🧾 বাস্তব জীবনের উদাহরণ 🎁 Composition: আপনি বিভিন্ন আইটেম (কম্পোনেন্ট)
        দিয়ে একটা গিফট বাক্স তৈরি করলেন। প্রতিটি আইটেম আলাদা ভাবে কাজ করে, কিন্তু একসাথে গিফট হিসেবে কাজ করছে। 🧬 Inheritance: আপনি একটি গাড়ি তৈরি
        করলেন একটি বেস গাড়ির উপর ভিত্তি করে, সবকিছু parent গাড়ি থেকে পাবেন। কিন্তু গাড়ির যেকোনো পরিবর্তন পুরো child-এ প্রভাব ফেলবে। ✅ উপসংহার:
        Composition Inheritance React এ সবচেয়ে ভালো পদ্ধতি ✅ React এ নিরুৎসাহিত ❌ Component-based thinking 🎯 OOP-style thinking 🧱 Flexible &
        readable Complex & rigid বেশি ব্যবহৃত কম ব্যবহৃত 🎁 Bonus: কখন ব্যবহার করবেন? প্রয়োজন ব্যবহার করুন UI তৈরি, layout design, reuse ✅
        Composition খুব জটিল logic শেয়ার করতে চাইলে (rare) ⚠️ Inheritance (not recommended)
      </div>
    </div>
  );
};

export default EventHandlingComponent;
