import { createRoot } from "react-dom/client";
import App from "./App";

const rootOfReact = createRoot(document.getElementById("root")!);
rootOfReact.render(<App />);
