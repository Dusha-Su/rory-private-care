import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { CallBar } from "./components/CallBar";
import { Footer } from "./components/Footer";
import { Nav } from "./components/Nav";
import { HowCareWorks } from "./pages/HowCareWorks";
import { Home } from "./pages/Home";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView();
      });
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

const basename =
  import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollManager />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/how-care-works" element={<HowCareWorks />} />
      </Routes>
      <Footer />
      <CallBar />
    </BrowserRouter>
  );
}
