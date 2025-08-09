import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemedText from "./ThemedText";

// Define the expected context type
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

const ThemedButton: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext) as ThemeContextType;

  const styles: React.CSSProperties = {
    background: theme === "light" ? "#a7a7a7ff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "10px 20px",
    border: "none",
    cursor: "pointer",
    marginTop: "20px",
  };

  return (
    <div>
      <button style={styles} onClick={toggleTheme}>
        Switch to
      </button>
      <ThemedText />
    </div>
  );
};

export default ThemedButton;
