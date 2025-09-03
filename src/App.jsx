import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Register from "./pages/Register";

export default function App() {
  const [route, setRoute] = useState(window.location.hash || "#/home");

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || "#/home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  if (route === "#/register") return <Register />;
  return <LandingPage />;
}