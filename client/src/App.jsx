import { BrowserRouter } from "react-router-dom";

import { AppRouter } from "./routes/AppRouter.jsx";

/**
 * Root application component.
 * @returns {JSX.Element} CareerSync app.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}
