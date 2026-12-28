import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Nach einem Deploy gibt es die alten /assets/-Chunks nicht mehr. Ein noch
// offener Tab holt sich dann per Reload die neue index.html. Der Merker in
// history.state übersteht den Reload: fehlt der Chunk dauerhaft, gibt es keine
// Schleife, sondern die ErrorBoundary.
window.addEventListener("vite:preloadError", () => {
  if (history.state?.chunkReloaded) return;
  history.replaceState({ ...history.state, chunkReloaded: true }, "");
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);
