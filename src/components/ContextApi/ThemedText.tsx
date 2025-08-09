import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

// Define the expected context type
interface ThemeContextType {
  themeName: string;
}

const ThemedText: React.FC = () => {
  const { themeName } = useContext(ThemeContext) as ThemeContextType;

  return <p>{themeName} Mode</p>;
};

export default ThemedText;
