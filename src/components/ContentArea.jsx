import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

export default function ContentArea() {
    const { theme } = useContext(ThemeContext);

    return (
        <div className={theme === "dark" ? "bg-dark" : "bg-light"}>
        <h2>Current Theme: {theme}</h2>
        </div>
    );
}
