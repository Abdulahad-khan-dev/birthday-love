import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Memories from "./pages/Memories.jsx";
import Letter from "./pages/Letter.jsx";
import Reasons from "./pages/Reasons.jsx";
import Cake from "./pages/Cake.jsx";
import Ending from "./pages/Ending.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/memories"
          element={<Memories />}
        />

        <Route
          path="/letter"
          element={<Letter />}
        />
        <Route path="/reasons" element={<Reasons />} />
        <Route path="/cake" element={<Cake />} />
        <Route path="/ending" element={<Ending />} />
      </Routes>

    </>
  );
}

export default App;