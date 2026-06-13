import { createRoot } from "react-dom/client";
import { setBaseUrl } from "@workspace/api-client-react";
import App from "./App";
import "./index.css";

// Configure API client to call the backend server
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
setBaseUrl(apiBaseUrl);

createRoot(document.getElementById("root")!).render(<App />);
