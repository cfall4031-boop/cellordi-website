import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { PageWrapper } from "./PageWrapper";
import { messagesApi } from "../../api";
import { GREEN, GREEN_GLOW, NAVY, FONT_DISPLAY, FONT_BODY, btn } from "../tokens";

const TEL = "5142375792";
const TEL_DISPLAY = "(514) 237-5792";
const TEL_HREF = `tel:${TEL}`;

// Remplacer par la vraie valeur Google Ads avant la mise en ligne
const GTAG_CONVERSION_ID = "AW-XXXXXXXXX/XXXXXXXXXXX";

// Thème clair — local à cette page uniquement
const L_BG     = "#ffffff";
const L_BG_ALT = "#f4f5f8";
const L_TEXT   = "#0c0c12";
const L_BODY   = "#4a4a5a";
const L_DIM    = "#8a8a9a";
const L_BORDER = "rgba(0,0,0,0.08)";
const L_CARD   = "#ffffff";

function trackCall() {
  const g = (window as any).gtag;
  if (typeof g === "function") {
    g("event", "conversion", { send_to: GTAG_CONVERSION_ID });
  }
}

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "CeLL&Ordi — Service à domicile",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5050 QC-132 #203",
    "addressLocality": "Sainte-Catherine",
    "addressRegion": "QC",
    "postalCode": "J5C 1L4",
    "addressCountry": "CA",
  },
  "telephone": "+15142375792",
  "url": "https://cellordi.ca/reparation-a-domicile",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "10:00", "closes": "19:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Saturday"], "opens": "11:00", "closes": "18:00" },
  ],
  "areaServed": [
    "Sainte-Catherine","Saint-Constant","Delson","Candiac","La Prairie",
    "Saint-Mathieu","Saint-Philippe","Châteauguay","Saint-Isidore","Saint-Rémi",
    "Brossard","Saint-Lambert","Mercier","Saint-Hubert","Léry",
    "Saint-Jacques-le-Mineur","Saint-Jean-sur-Richelieu",
  ],
};

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.32.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.01L6.6 10.8z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

/* H avec cadre téléphone + écran fissuré superposé */
const PhoneH = () => (
  <span style={{ position: "relative", display: "inline-block" }}>
    H
    <svg
      aria-hidden
      style={{
        position: "absolute",
        left: "-12%", top: "-18%",
        width: "124%", height: "136%",
        pointerEvents: "none", overflow: "visible",
      }}
      viewBox="0 0 88 120"
    >
      {/* Cadre du téléphone */}
      <rect x="1.5" y="1.5" width="85" height="117" rx="13"
        fill="none" stroke="#0a0a0a" strokeWidth="4"/>
      {/* Caméra (pill) */}
      <rect x="27" y="7" width="34" height="8" rx="4" fill="#0a0a0a"/>
      {/* Barre home */}
      <rect x="30" y="108" width="28" height="4" rx="2" fill="#0a0a0a"/>

      {/* Fissures — impact sur le crossbar du H, légèrement à gauche */}
      <g stroke="#E8E8E8" strokeLinecap="round" fill="none">
        {/* Lignes primaires depuis (34, 60) */}
        <line x1="34" y1="60" x2="6"  y2="24" strokeWidth="4.5"/>
        <line x1="34" y1="60" x2="24" y2="6"  strokeWidth="4"/>
        <line x1="34" y1="60" x2="62" y2="10" strokeWidth="4"/>
        <line x1="34" y1="60" x2="84" y2="40" strokeWidth="3.5"/>
        <line x1="34" y1="60" x2="84" y2="78" strokeWidth="3.5"/>
        <line x1="34" y1="60" x2="62" y2="108" strokeWidth="4"/>
        <line x1="34" y1="60" x2="24" y2="112" strokeWidth="4"/>
        <line x1="34" y1="60" x2="4"  y2="88" strokeWidth="4"/>
        {/* Branches secondaires */}
        <line x1="52" y1="28" x2="68" y2="12" strokeWidth="2.8"/>
        <line x1="52" y1="28" x2="68" y2="38" strokeWidth="2.2"/>
        <line x1="70" y1="58" x2="86" y2="58" strokeWidth="2.2"/>
        <line x1="52" y1="90" x2="68" y2="106" strokeWidth="2.8"/>
        <line x1="52" y1="90" x2="66" y2="82" strokeWidth="2.2"/>
        <line x1="14" y1="38" x2="4"  y2="50" strokeWidth="2.2"/>
        <line x1="14" y1="80" x2="4"  y2="68" strokeWidth="2.2"/>
        {/* Micro-éclats autour du point d'impact */}
        <line x1="34" y1="60" x2="40" y2="54" strokeWidth="2.5"/>
        <line x1="34" y1="60" x2="40" y2="66" strokeWidth="2.5"/>
        <line x1="34" y1="60" x2="28" y2="54" strokeWidth="2.5"/>
        <line x1="34" y1="60" x2="28" y2="66" strokeWidth="2.5"/>
      </g>
      {/* Point d'impact */}
      <circle cx="34" cy="60" r="4.5" fill="#E8E8E8" opacity="0.95"/>
    </svg>
  </span>
);

function renderCrackedTitle(title: string) {
  const chezIdx = title.toLowerCase().indexOf("chez");
  if (chezIdx < 0) return <>{title}</>;
  // chezIdx+0 = "c", chezIdx+1 = "h" → PhoneH, chezIdx+2 = "ez..."
  return (
    <>
      {title.slice(0, chezIdx + 1)}
      <PhoneH />
      {title.slice(chezIdx + 2)}
    </>
  );
}

export function RepADomicile() {
  const { t } = useTranslation();

  const [hovCall, setHovCall] = useState(false);
  const [hovCb, setHovCb] = useState(false);

  const [cbPrenom, setCbPrenom]     = useState("");
  const [cbPhone, setCbPhone]       = useState("");
  const [cbProbleme, setCbProbleme] = useState("");
  const [cbLoading, setCbLoading]   = useState(false);
  const [cbSent, setCbSent]         = useState(false);
  const [cbError, setCbError]       = useState("");

  const handleCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbError("");
    if (!cbPrenom.trim() || !cbPhone.trim() || !cbProbleme.trim()) return;
    setCbLoading(true);
    try {
      await messagesApi.send({
        nom: cbPrenom, email: "", telephone: cbPhone,
        sujet: "Rappel domicile",
        message: `Rappel domicile — ${cbPrenom} — ${cbPhone} — ${cbProbleme}`,
      });
      setCbSent(true);
    } catch {
      setCbError(t("repDomicile.callback.error"));
    }
    setCbLoading(false);
  };

  const steps = t("repDomicile.how.steps", { returnObjects: true }) as { num: string; title: string; desc: string }[];
  const cards = t("repDomicile.repairs.cards", { returnObjects: true }) as { title: string; items: string[]; note?: string }[];

  const inputStyle: React.CSSProperties = {
    width: "100%", boxSizing: "border-box",
    background: "#ffffff",
    border: "1px solid rgba(0,0,0,0.18)",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    color: L_TEXT,
    fontFamily: FONT_BODY,
    fontSize: "1rem",
    outline: "none",
  };

  return (
    <PageWrapper
      title={t("repDomicile.pageTitle")}
      description={t("repDomicile.metaDesc")}
      mobileCtaSingle
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      {/* ════════════════════════════════════════════════════════
          SECTION 2 — HERO  (style "imprimerie" — fond gris, typo massive)
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: "#e8e8e8",
        padding: "6rem 2rem 5rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Lignes décoratives verticales (hachures) à droite */}
        <div aria-hidden style={{
          position: "absolute", top: 0, right: 0, bottom: 0, width: "120px",
          backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 2px, transparent 2px, transparent 10px)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: "3rem" }} className="hero-layout">

          {/* Colonne texte */}
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>

            {/* Étiquette type "» HEAVY & POWERFUL" */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.8rem", fontWeight: 800, color: "#555", letterSpacing: "0.14em", textTransform: "uppercase" }}>
                »{t("repDomicile.hero.badge")}
              </span>
              <span style={{ flex: 1, height: "1px", background: "rgba(0,0,0,0.15)" }} />
              <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700, color: "#888", letterSpacing: "0.12em", textTransform: "uppercase" }}>
                /// SERVICE MOBILE
              </span>
            </div>

            {/* H1 — massif, uppercase, condensé */}
            <h1 style={{
              fontFamily: FONT_DISPLAY, fontWeight: 900,
              fontSize: "clamp(3rem, 9vw, 7rem)",
              color: "#0a0a0a",
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              margin: "0 0 0.5rem",
            }}>
              {renderCrackedTitle(t("repDomicile.hero.title"))}
            </h1>

            {/* Barre verte signature */}
            <div style={{ width: "80px", height: "6px", background: GREEN, margin: "1.4rem 0" }} />

            <p style={{
              fontFamily: FONT_BODY, fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              color: "#444", lineHeight: 1.65, margin: "0 0 2.5rem", maxWidth: "480px",
            }}>
              {t("repDomicile.hero.subtitle")}
            </p>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", alignItems: "center", marginBottom: "1.4rem" }}>
              <a
                href={TEL_HREF}
                onClick={trackCall}
                onMouseEnter={() => setHovCall(true)}
                onMouseLeave={() => setHovCall(false)}
                style={{
                  ...btn(hovCall ? GREEN_GLOW : GREEN, NAVY),
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  fontSize: "1.1rem", padding: "1rem 2.2rem",
                  borderRadius: "0px", fontWeight: 800, textDecoration: "none",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                }}
              >
                <PhoneIcon /> {t("repDomicile.hero.cta_call")}
              </a>
              <a
                href="#rappel"
                onMouseEnter={() => setHovCb(true)}
                onMouseLeave={() => setHovCb(false)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.6rem",
                  fontSize: "1.05rem", padding: "1rem 2rem",
                  borderRadius: "0px", fontWeight: 800, textDecoration: "none",
                  background: "transparent",
                  color: "#0a0a0a",
                  border: `2px solid ${hovCb ? "#0a0a0a" : "rgba(0,0,0,0.3)"}`,
                  transition: "border-color 0.2s",
                  letterSpacing: "0.04em", textTransform: "uppercase",
                }}
              >
                {t("repDomicile.hero.cta_callback")}
              </a>
            </div>

            <p style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: "#777", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {t("repDomicile.hero.hours")}
            </p>
          </div>

          {/* Image avant/après — fond blanc fondu via multiply */}
          <div style={{
            flex: "0 0 auto", width: "clamp(260px, 38vw, 440px)",
            overflow: "hidden",
          }} className="hero-img-wrap">
            <img
              src="/before-after.svg"
              alt="Réparation d'écran iPhone — avant et après"
              style={{
                width: "100%",
                display: "block",
              }}
            />
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 3 — COMMENT ÇA MARCHE
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: L_BG_ALT, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700, color: GREEN, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {t("repDomicile.how.tag")}
            </span>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: L_TEXT, margin: "0.5rem 0 0", letterSpacing: "-0.01em" }}>
              {t("repDomicile.how.title")}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="rad-steps">
            {steps.map(step => (
              <div key={step.num} style={{
                background: L_CARD, border: `1px solid ${L_BORDER}`,
                borderRadius: "12px", padding: "1.8rem",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}>
                <div style={{
                  fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "2.5rem",
                  color: GREEN, lineHeight: 1, marginBottom: "1rem",
                  letterSpacing: "-0.04em",
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1rem", color: "#0a0a0a", margin: "0 0 0.5rem" }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.88rem", color: "#333", lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 4 — CE QU'ON RÉPARE
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: L_BG, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700, color: GREEN, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {t("repDomicile.repairs.tag")}
            </span>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: L_TEXT, margin: "0.5rem 0 0", letterSpacing: "-0.01em" }}>
              {t("repDomicile.repairs.title")}
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="rad-cards">
            {cards.map(card => (
              <div key={card.title} style={{
                background: L_CARD, border: `1px solid ${L_BORDER}`,
                borderRadius: "12px", padding: "1.8rem",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                display: "flex", flexDirection: "column",
              }}>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.05rem", color: L_TEXT, margin: "0 0 1rem" }}>
                  {card.title}
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 auto", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {card.items.map(item => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}>
                      <CheckIcon />
                      <span style={{ fontFamily: FONT_BODY, fontSize: "0.87rem", color: L_BODY, lineHeight: 1.5 }}>{item}</span>
                    </li>
                  ))}
                </ul>
                {card.note && (
                  <p style={{
                    fontFamily: FONT_BODY, fontSize: "0.8rem", color: L_DIM,
                    marginTop: "1.2rem", paddingTop: "1rem",
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                    lineHeight: 1.55,
                  }}>
                    {card.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a
              href={TEL_HREF}
              onClick={trackCall}
              style={{
                ...btn(GREEN, NAVY),
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                fontSize: "1rem", padding: "0.9rem 2rem", borderRadius: "8px", textDecoration: "none",
              }}
            >
              <PhoneIcon /> {t("repDomicile.hero.cta_call")}
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 5 — ZONE DESSERVIE
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: L_BG_ALT, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700, color: GREEN, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {t("repDomicile.zone.tag")}
          </span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: L_TEXT, margin: "0.5rem 0 1rem", letterSpacing: "-0.01em" }}>
            {t("repDomicile.zone.title")}
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontSize: "1rem", color: L_BODY, lineHeight: 1.65, marginBottom: "2rem" }}>
            {t("repDomicile.zone.text")}
          </p>
          <a
            href={TEL_HREF}
            onClick={trackCall}
            style={{
              ...btn(GREEN, NAVY),
              display: "inline-flex", alignItems: "center", gap: "0.5rem",
              fontSize: "0.95rem", padding: "0.8rem 1.8rem", borderRadius: "8px", textDecoration: "none",
            }}
          >
            <PhoneIcon /> {t("repDomicile.zone.cta")}
          </a>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          SECTION 6 — FORMULAIRE DE RAPPEL
      ════════════════════════════════════════════════════════ */}
      <section id="rappel" style={{ background: L_BG, padding: "5rem 1rem" }}>
        <div style={{ maxWidth: "520px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: L_TEXT, margin: "0 0 0.6rem", letterSpacing: "-0.01em" }}>
              {t("repDomicile.callback.title")}
            </h2>
            <p style={{ fontFamily: FONT_BODY, fontSize: "0.95rem", color: L_BODY, margin: 0 }}>
              {t("repDomicile.callback.subtitle")}
            </p>
          </div>

          {cbSent ? (
            <div style={{
              background: "rgba(109,212,0,0.07)", border: "1px solid rgba(109,212,0,0.25)",
              borderRadius: "12px", padding: "2rem", textAlign: "center",
            }}>
              <div style={{ fontSize: "2rem", color: GREEN, marginBottom: "0.8rem" }}>✓</div>
              <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.1rem", color: GREEN, margin: "0 0 0.4rem" }}>
                {t("repDomicile.callback.sent_title")}
              </p>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.9rem", color: L_BODY, margin: 0 }}>
                {t("repDomicile.callback.sent_text")}
              </p>
            </div>
          ) : (
            <form onSubmit={handleCallback} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <label style={{ fontFamily: FONT_BODY, fontSize: "0.85rem", color: L_BODY, display: "block", marginBottom: "0.4rem" }}>
                  {t("repDomicile.callback.prenom")}
                </label>
                <input type="text" value={cbPrenom} onChange={e => setCbPrenom(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={{ fontFamily: FONT_BODY, fontSize: "0.85rem", color: L_BODY, display: "block", marginBottom: "0.4rem" }}>
                  {t("repDomicile.callback.telephone")}
                </label>
                <input type="tel" value={cbPhone} onChange={e => setCbPhone(e.target.value)} required style={inputStyle} inputMode="tel" />
              </div>
              <div>
                <label style={{ fontFamily: FONT_BODY, fontSize: "0.85rem", color: L_BODY, display: "block", marginBottom: "0.4rem" }}>
                  {t("repDomicile.callback.probleme")}
                </label>
                <textarea
                  value={cbProbleme}
                  onChange={e => setCbProbleme(e.target.value)}
                  required rows={3}
                  style={{ ...inputStyle, resize: "vertical", minHeight: "80px" }}
                  placeholder={t("repDomicile.callback.probleme_placeholder")}
                />
              </div>
              {cbError && (
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.85rem", color: "#cc2200", margin: 0 }}>
                  {cbError}
                </p>
              )}
              <button
                type="submit"
                disabled={cbLoading}
                style={{
                  ...btn(GREEN, NAVY),
                  border: "none", cursor: cbLoading ? "not-allowed" : "pointer",
                  opacity: cbLoading ? 0.7 : 1,
                  padding: "1rem", borderRadius: "10px",
                  fontSize: "1rem", fontWeight: 700,
                  display: "block", width: "100%",
                }}
              >
                {cbLoading ? t("repDomicile.callback.sending") : t("repDomicile.callback.submit")}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Disclaimer Google Ads — atelier indépendant */}
      <div style={{
        background: "#f0f0f0",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        padding: "1rem 2rem",
        textAlign: "center",
      }}>
        <p style={{
          fontFamily: FONT_BODY,
          fontSize: "0.78rem",
          color: "#777",
          margin: 0,
          maxWidth: "800px",
          marginInline: "auto",
          lineHeight: 1.5,
        }}>
          CeLL&amp;Ordi est un atelier de réparation indépendant. Nous ne sommes affiliés à aucune marque (Apple, Samsung, Google, Microsoft, etc.). Toutes les marques mentionnées sur ce site sont la propriété de leurs détenteurs respectifs.
        </p>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .rad-steps { grid-template-columns: 1fr !important; }
          .rad-cards { grid-template-columns: 1fr !important; }
          .hero-layout { flex-direction: column !important; gap: 2rem !important; }
          .hero-img-wrap { width: 100% !important; max-width: 340px; margin: 0 auto; }
        }
        @media (min-width: 701px) and (max-width: 900px) {
          .rad-steps { grid-template-columns: 1fr 1fr !important; }
          .rad-cards { grid-template-columns: 1fr 1fr !important; }
          .hero-layout { gap: 1.5rem !important; }
        }
        #rappel input::placeholder,
        #rappel textarea::placeholder { color: #8a8a9a; }
        #rappel input:focus,
        #rappel textarea:focus {
          border-color: rgba(109,212,0,0.6) !important;
          box-shadow: 0 0 0 3px rgba(109,212,0,0.1);
        }
      `}</style>
    </PageWrapper>
  );
}
