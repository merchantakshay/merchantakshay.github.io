import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

import "./components/travel.js";
import "./components/interests.js";
import "./components/places.js";
import "./components/showcase.js";
import "./components/home.js";
import "./components/work.js";
import "./styles/travel.css";
import "./styles/interests.css";
import "./styles/places.css";
import "./styles/showcase.css";
import "./styles/home.css";
import "./styles/work.css";
import "./styles/site-standards.css";
import "./styles/topbar.css";
import "./styles/editorial-refinement.css";
import "./styles/home-collage.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><App /></React.StrictMode>,
);
