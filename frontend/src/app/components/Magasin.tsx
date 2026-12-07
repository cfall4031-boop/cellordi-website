import React, { useState } from "react";
import { PageWrapper } from "./PageWrapper";
import { GREEN, GREEN_GLOW, NAVY, FONT_DISPLAY, FONT_BODY, btn } from "../tokens";

const TEL_DISPLAY = "(514) 237-5792";
const TEL_HREF = "tel:5142375792";
const MAPS_HREF = "https://maps.google.com/?q=5050+QC-132+%23203+Sainte-Catherine+QC";

// Thème clair — local à cette page
const L_BG     = "#ffffff";
const L_BG_ALT = "#f4f5f8";
const L_TEXT   = "#0c0c12";
const L_BODY   = "#4a4a5a";
const L_BORDER = "rgba(0,0,0,0.08)";

const VILLES = [
  "Brossard",
  "Saint-Lambert",
  "Saint-Hubert",
  "Mercier",
  "Léry",
  "Saint-Jacques-le-Mineur",
  "Saint-Jean-sur-Richelieu",
];

const PRODUITS = [
  {
    titre: "Cellulaires reconditionnés",
    texte: "Des cellulaires remis en état, prêts à utiliser. Appelez pour savoir quels modèles sont en stock.",
    icone: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={L_TEXT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="2" width="12" height="20" rx="2.5" />
        <line x1="11" y1="18.5" x2="13" y2="18.5" />
      </svg>
    ),
  },
  {
    titre: "Ordinateurs usagés",
    texte: "Portables et ordinateurs usagés pour l'école, le travail ou la maison. Appelez pour connaître les modèles disponibles.",
    icone: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={L_TEXT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="11" rx="1.5" />
        <path d="M2 19h20" />
      </svg>
    ),
  },
  {
    titre: "Chargeurs et câbles",
    texte: "Chargeurs et câbles pour cellulaires, tablettes et ordinateurs. Dites-nous votre appareil, on vous dit ce qui convient.",
    icone: (
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={L_TEXT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 2v5M15 2v5" />
        <path d="M6 7h12v4a6 6 0 0 1-12 0V7z" />
        <path d="M12 17v5" />
      </svg>
    ),
  },
];

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.32.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.01L6.6 10.8z"/>
  </svg>
);

const tag: React.CSSProperties = {
  fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700, color: GREEN,
  letterSpacing: "0.12em", textTransform: "uppercase",
};
const h2: React.CSSProperties = {
  fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
  color: L_TEXT, margin: "0.5rem 0 0", letterSpacing: "-0.01em",
};
const card: React.CSSProperties = {
  background: L_BG, border: `1px solid ${L_BORDER}`, borderRadius: "12px",
  padding: "1.8rem", boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
};

function CallButton({ big = false }: { big?: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={TEL_HREF}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        ...btn(hov ? GREEN_GLOW : GREEN, NAVY),
        display: "inline-flex", alignItems: "center", gap: "0.6rem",
        fontSize: big ? "1.1rem" : "1rem", padding: big ? "1rem 2.2rem" : "0.9rem 1.8rem",
        borderRadius: "0px", fontWeight: 800, textDecoration: "none",
        letterSpacing: "0.04em", textTransform: "uppercase",
      }}
    >
      <PhoneIcon /> Appeler {TEL_DISPLAY}
    </a>
  );
}

export function Magasin() {
  return (
    <PageWrapper
      title="Magasin CeLL&Ordi — Cellulaires reconditionnés et ordinateurs usagés | Sainte-Catherine"
      description="Cellulaires reconditionnés, ordinateurs usagés, chargeurs et câbles à Sainte-Catherine. En magasin ou livré à Brossard, Saint-Lambert, Saint-Hubert, Saint-Jean-sur-Richelieu et environs."
      mobileCtaSingle
    >
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ background: L_BG, padding: "8rem 1rem 5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={tag}>Magasin CeLL&amp;Ordi · Sainte-Catherine</span>
          <h1 style={{
            fontFamily: FONT_DISPLAY, fontWeight: 900,
            fontSize: "clamp(2.4rem, 7vw, 4.8rem)", color: "#0a0a0a",
            lineHeight: 0.95, letterSpacing: "-0.03em", margin: "0.8rem 0 0",
          }}>
            Cellulaires et ordinateurs, en magasin ou livrés chez vous
          </h1>
          <div style={{ width: "80px", height: "6px", background: GREEN, margin: "1.6rem 0" }} />
          <p style={{ fontFamily: FONT_BODY, fontSize: "clamp(1rem, 2vw, 1.15rem)", color: "#444", lineHeight: 1.65, margin: "0 0 2.2rem", maxWidth: "560px" }}>
            Cellulaires reconditionnés, ordinateurs usagés, chargeurs et câbles.
            Passez nous voir à Sainte-Catherine, ou appelez-nous pour une livraison sur la Rive-Sud.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", alignItems: "center" }}>
            <CallButton big />
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center",
                fontFamily: FONT_DISPLAY, fontSize: "1rem", padding: "0.95rem 1.8rem",
                fontWeight: 800, textDecoration: "none", color: "#0a0a0a",
                border: "2px solid rgba(0,0,0,0.3)", letterSpacing: "0.04em", textTransform: "uppercase",
              }}
            >
              Nous trouver
            </a>
          </div>
        </div>
      </section>

      {/* ── PRODUITS ─────────────────────────────────────── */}
      <section style={{ background: L_BG_ALT, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={tag}>En magasin</span>
            <h2 style={h2}>Ce que vous trouverez chez nous</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {PRODUITS.map(p => (
              <div key={p.titre} style={card}>
                <div style={{ marginBottom: "1rem" }}>{p.icone}</div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "1.1rem", color: "#0a0a0a", margin: "0 0 0.5rem" }}>
                  {p.titre}
                </h3>
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, lineHeight: 1.6, margin: 0 }}>
                  {p.texte}
                </p>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", fontFamily: FONT_BODY, color: L_BODY, margin: "2rem 0 0" }}>
            Le stock change souvent : appelez-nous au <a href={TEL_HREF} style={{ color: L_TEXT, fontWeight: 700 }}>{TEL_DISPLAY}</a> pour savoir ce qui est disponible.
          </p>
        </div>
      </section>

      {/* ── LIVRAISON OU MAGASIN ─────────────────────────── */}
      <section style={{ background: L_BG, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={tag}>Comme vous voulez</span>
            <h2 style={h2}>Livré chez vous ou en magasin</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            <div style={card}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "1.15rem", color: "#0a0a0a", margin: "0 0 0.8rem" }}>
                Livraison sur la Rive-Sud
              </h3>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, lineHeight: 1.6, margin: "0 0 1rem" }}>
                Nous livrons à :
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1rem" }}>
                {VILLES.map(v => (
                  <span key={v} style={{
                    fontFamily: FONT_BODY, fontSize: "0.85rem", color: L_TEXT,
                    background: L_BG_ALT, border: `1px solid ${L_BORDER}`,
                    padding: "0.3rem 0.7rem", borderRadius: "999px",
                  }}>{v}</span>
                ))}
              </div>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, lineHeight: 1.6, margin: 0 }}>
                et les environs. Appelez-nous pour les détails de livraison.
              </p>
            </div>
            <div style={card}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "1.15rem", color: "#0a0a0a", margin: "0 0 0.8rem" }}>
                Notre magasin
              </h3>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, lineHeight: 1.7, margin: "0 0 1rem" }}>
                5050 QC-132 #203<br />
                Sainte-Catherine, QC J5C 1L4
              </p>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, lineHeight: 1.7, margin: "0 0 1.2rem" }}>
                Lundi au vendredi : 10 h à 19 h<br />
                Samedi : 11 h à 18 h
              </p>
              <a href={MAPS_HREF} target="_blank" rel="noopener noreferrer" style={{ fontFamily: FONT_BODY, color: L_TEXT, fontWeight: 700 }}>
                Voir sur Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPEL FINAL ──────────────────────────────────── */}
      <section style={{ background: NAVY, padding: "4.5rem 1rem", textAlign: "center" }}>
        <h2 style={{ ...h2, color: "#ffffff", margin: "0 0 1.5rem" }}>
          Une question sur un appareil ?
        </h2>
        <CallButton big />
        <p style={{ fontFamily: FONT_BODY, fontSize: "0.85rem", color: "#9090a8", margin: "2rem 0 0" }}>
          Vous cherchez plutôt nos autres services ? <a href="/#services" style={{ color: "#ffffff" }}>Voir les services</a>
        </p>
      </section>
    </PageWrapper>
  );
}

export default Magasin;
