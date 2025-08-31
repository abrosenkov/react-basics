// src/main.tsx

import { createRoot } from "react-dom/client";
import App from "./components/App/App";
// import "./styles/app.css";

import "modern-normalize";

// import "./global.css";

createRoot(document.getElementById("root") as HTMLElement).render(<App />);
