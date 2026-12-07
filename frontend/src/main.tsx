import './i18n';
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { AnimatePresence } from "motion/react";
import App from "./app/App.tsx";
import Admin from "./app/components/Admin.tsx";
import BlogListing from "./app/components/BlogListing.tsx";
import BlogArticle from "./app/components/BlogArticle.tsx";
import ServiceDetail from "./app/components/ServiceDetail.tsx";
import NotFound from "./app/components/NotFound.tsx";
import DevPhone from "./app/components/DevPhone.tsx";
import PortailCellCare from "./app/components/PortailCellCare.tsx";
import ContactPage from "./app/components/ContactPage.tsx";
import DechargePage from "./app/components/DechargePage.tsx";
import AvisPage from "./app/components/AvisPage.tsx";
import FAQPage from "./app/components/FAQPage.tsx";
import { RepADomicile } from "./app/components/RepADomicile.tsx";
import { Magasin } from "./app/components/Magasin.tsx";
import { ScrollRestoration } from "./app/components/ScrollRestoration.tsx";
import "./styles/index.css";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<App />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/decharge" element={<DechargePage />} />
        <Route path="/avis" element={<AvisPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/blog" element={<BlogListing />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="/reparation-a-domicile" element={<RepADomicile />} />
        <Route path="/reparation/domicile" element={<RepADomicile />} />
        <Route path="/magasin" element={<Magasin />} />
        <Route path="/mon-cell-care" element={<PortailCellCare />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/*" element={<Admin />} />
        <Route path="/dev/phone" element={<DevPhone />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

// ── Enregistrement Service Worker (PWA + Push) ──────────────
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(console.error);
  });
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ScrollRestoration />
    <AnimatedRoutes />
  </BrowserRouter>
);
