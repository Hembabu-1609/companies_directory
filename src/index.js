import ReactDOM from "react-dom/client";
import App from "./App";
import { CompaniesProvider } from "./context/CompaniesContext";
import "./index.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <CompaniesProvider>
    <App />
  </CompaniesProvider>
);
