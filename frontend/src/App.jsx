import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AuthModalProvider from "./components/auth/AuthModalProvider";
import Auth from "./pages/Auth";
import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <AuthModalProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </AuthModalProvider>
    </BrowserRouter>
  );
}