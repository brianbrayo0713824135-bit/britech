import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { LiveBackground } from "./components/LiveBackground";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const AboutBrian = lazy(() => import("./pages/AboutBrian"));
const WebDesign = lazy(() => import("./pages/WebDesign"));
const WebDevelopment = lazy(() => import("./pages/WebDevelopment"));
const EcommerceDevelopment = lazy(() => import("./pages/EcommerceDevelopment"));
const SoftwareDevelopment = lazy(() => import("./pages/SoftwareDevelopment"));
const NetworkingSolutions = lazy(() => import("./pages/NetworkingSolutions"));
const BusinessAutomation = lazy(() => import("./pages/BusinessAutomation"));
const ITSupport = lazy(() => import("./pages/ITSupport"));
const Branding = lazy(() => import("./pages/Branding"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const Contact = lazy(() => import("./pages/Contact"));
const Admin = lazy(() => import("./pages/Admin"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return (
    <section className="page-hero section">
      <div className="page-hero-inner">
        <span className="section-kicker">404 / PAGE NOT FOUND</span>
        <h1>This page is not here.</h1>
        <p className="page-hero-lead">The link may be outdated or the page may have moved. Let's get you back to something useful.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="/">
            Back to home
          </a>
          <a className="button button-quiet" href="/contact">
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <LiveBackground />
      <div className="site-shell">
        <Header />
        <main>
          <Suspense fallback={<div className="page-loading">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/about-brian" element={<AboutBrian />} />
              <Route path="/web-design" element={<WebDesign />} />
              <Route path="/web-development" element={<WebDevelopment />} />
              <Route path="/ecommerce-development" element={<EcommerceDevelopment />} />
              <Route path="/software-development" element={<SoftwareDevelopment />} />
              <Route path="/networking-solutions" element={<NetworkingSolutions />} />
              <Route path="/business-automation" element={<BusinessAutomation />} />
              <Route path="/it-support" element={<ITSupport />} />
              <Route path="/branding" element={<Branding />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}