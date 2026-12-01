import { useEffect, useState } from "react";
import "./App.css";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import Hero from "./components/Hero";
import InstagramReels from "./components/InstagramReels";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import { LanguageProvider } from "./contexts/LanguageContext";
import ProductsPage from "./pages/ProductsPage";

const getInitialPage = () => {
  if (typeof window === "undefined") return "home";
  return window.location.hash === "#/products" || window.location.pathname === "/products"
    ? "products"
    : "home";
};

function App() {
  const [currentPage, setCurrentPage] = useState(getInitialPage);

  useEffect(() => {
    const syncFromLocation = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
    };
  }, []);

  useEffect(() => {
    const isProducts = currentPage === "products";
    const title = isProducts
      ? "Products & Price List | TMT Bars, Ultratech & ACC Cement, Profile Sheets & MS Pipe - Om Traders Sankara"
      : "Om Traders Sankara | Building Materials, TMT Bars, Cement, Profile Sheets & MS Pipe in Sankara (Jonk), CG";
    const description = isProducts
      ? "Check building material prices at Om Traders Sankara (Jonk), Chhattisgarh: Sartha TMT (8mm-16mm), Goel Binding Wire, Goel TMT, Ultratech Cement (Normal & Premium), ACC Cement (Normal & Premium), Profile Sheet (All Sizes), and MS Pipe."
      : "Om Traders in Sankara (Jonk), Chhattisgarh (492112) supplies quality building materials including Sartha TMT (8mm-16mm), Goel TMT, Goel Binding Wire, Ultratech & ACC Cement (Normal & Premium), Profile Sheets (All Sizes), and MS Pipe with 10+ years of trusted service.";
    const canonicalUrl = isProducts
      ? "https://omtraderssankara.in/products"
      : "https://omtraderssankara.in/";

    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
  }, [currentPage]);

  const navigateTo = (page, sectionId) => {
    if (page === "products") {
      setCurrentPage("products");
      if (window.location.hash !== "#/products") {
        window.history.pushState(null, "", "#/products");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetHash = sectionId ? `#${sectionId}` : "#home";
    const switchingPages = currentPage !== "home";
    setCurrentPage("home");
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }

    const scrollToTarget = () => {
      if (!sectionId || sectionId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    };

    if (switchingPages) {
      requestAnimationFrame(() => setTimeout(scrollToTarget, 40));
    } else {
      scrollToTarget();
    }
  };

  return (
    <LanguageProvider>
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />
      {currentPage === "products" ? (
        <ProductsPage onBackHome={() => navigateTo("home", "home")} />
      ) : (
        <main>
          <Hero onViewProducts={() => navigateTo("products")} />
          <Services />
          <Products onViewProducts={() => navigateTo("products")} />
          <Testimonials />
          <GallerySection />
          <InstagramReels />
          <Contact />
        </main>
      )}
      <Footer onNavigate={navigateTo} />
    </LanguageProvider>
  );
}

export default App;
