import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Technologies from "./components/Technologies";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Freelance from "./pages/Freelance";

function getIsFreelanceRoute() {
  return window.location.hash.startsWith("#/freelance");
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isFreelance, setIsFreelance] = useState(getIsFreelanceRoute);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setIsFreelance(getIsFreelanceRoute());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {isFreelance ? (
          <Freelance
            onBackHome={() => {
              window.location.hash = "#/";
              setIsFreelance(false);
            }}
          />
        ) : (
          <>
            <Hero />
            <Technologies />
            <Projects />
            <Experience />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
