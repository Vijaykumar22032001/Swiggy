import React from "react";
import { createRoot } from "react-dom/client";


const App = () => <h1>Hello from React with Parcel!</h1>;
const container = document.getElementById("app");
const root = createRoot(container);
root.render(<App />);
