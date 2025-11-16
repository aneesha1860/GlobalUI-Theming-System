import ThemeProvider from "./context/ThemeProvider";
import ThemeToggle from "./components/controls/ThemeToggle";
import ContentArea from "./components/ContentArea";

export default function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>Global UI Theming system</h1>
        <ThemeToggle />
        <ContentArea />
      </div>
    </ThemeProvider>
  );
}
