import React from "react";
import { Link } from "react-router-dom";

interface VirtualDOMProps {
  onClose?: () => void;
}

// Extracted styles for better maintainability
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


const VirtualDOM: React.FC<VirtualDOMProps> = ({ onClose }) => {
  return (
    <div style={styles.container}>
      {/* Navigation */}
      <Link to="/" style={styles.backButton}>
        ← Back to Home
      </Link>
      {onClose && (
        <button style={styles.closeButton} onClick={onClose} title="Close">
          ×
        </button>
      )}

      {/* Header */}
      <h1 style={styles.header}>🌐 Virtual DOM in React</h1>

      {/* Hero Image - Only if the image exists */}
      <img
        src="/dom.png"
        alt="Virtual DOM Illustration"
        style={styles.heroImage}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />

      <div>
        🧠 Virtual DOM কি? Virtual DOM (ভাচুয়াল DOM) হলো DOM-এর একটি লাইটওয়েট কপি, যেটা মেমোরিতে থাকে। এটি জাভাস্ক্রিপ্ট অবজেক্ট হিসেবে বর্তমান UI এর
        একটি ভার্চুয়াল উপস্থাপন। এটি বাস্তব (real) DOM এর মতোই দেখতে, কিন্তু এটি মেমোরিতে রাখা হয়। যখন কোনো পরিবর্তন ঘটে, React প্রথমে Virtual DOM
        আপডেট করে। তারপর Virtual DOM এবং Real DOM-এর মধ্যে পার্থক্য বের করে শুধু পরিবর্তিত অংশটা Real DOM-এ আপডেট করে। <br />❓ কেন Virtual DOM ব্যবহার করা 
        হয়? <br /> Traditional JavaScript framework-এ: সরাসরি DOM আপডেট হলে অনেক ধীরগতির হয় কারণ DOM manipulation ব্যয়বহুল। প্রতিবার পরিবর্তনের জন্য পুরা DOM
        tree রেন্ডার করতে হয়। React এর Virtual DOM এ: DOM এর পরিবর্তন আগে Virtual DOM এ করা হয় তারপর diffing algorithm ব্যবহার করে কোন অংশ পরিবর্তিত
        হয়েছে তা চিহ্নিত করে শুধুমাত্র পরিবর্তিত অংশটুকুই Real DOM এ আপডেট করে এতে করে অনেক কম রিসোর্স খরচ হয় এবং অ্যাপ অনেক দ্রুত কাজ করে। ✅ উদাহরণ
        দিয়ে বুঝি ধরুন আপনি একটা লিস্ট দেখাচ্ছেন:
        <ul>
          <li>Item 1</li>
          <li>Item 2</li>
        </ul>
        এখন আপনি Item 3 অ্যাড করলেন। <br /> Without Virtual DOM: পুরো ul রেন্ডার হয় নতুন করে <br /> With Virtual DOM: React Virtual DOM আগে চেক করে দেখে শুধু ৩য় li
        টা নতুন তাই শুধু ঐ li টা বাস্তব DOM এ আপডেট করে <br />⚙️ কীভাবে কাজ করে? JSX দিয়ে UI তৈরি হয় JSX → React.createElement → Virtual DOM object তৈরি হয়
        এই object প্রথমবার Real DOM এ রেন্ডার হয় পরিবর্তন হলে নতুন Virtual DOM তৈরি হয় React diff algorithm দিয়ে আগের ও নতুন Virtual DOM তুলনা করে
        Real DOM এ শুধু পরিবর্তিত অংশটাই আপডেট হয় (reconciliation) 📌 উপকারিতা ✅ DOM manipulation কমে ✅ অ্যাপ দ্রুত কাজ করে ✅ Re-render efficient
        হয় ✅ Performance optimization 👉 সংক্ষেপে: বিষয় Traditional DOM Virtual DOM আপডেট পুরো DOM আপডেট করে শুধু পরিবর্তিত অংশ গতি ধীর দ্রুত ব্যবহার
        জটিল UI-তে স্লো হয় জটিল UI-তে ভালো কাজ করে
      </div>
      <img src="dom-tree.png" alt="" style={{ maxWidth: "100%", height: "auto" }} />
    </div>
  );
};

export default VirtualDOM;
