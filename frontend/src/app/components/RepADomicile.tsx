import React, { useState } from "react";
import { PageWrapper } from "./PageWrapper";
import { NAVY, NAVY_MID, GREEN, GREEN_GLOW, WHITE, GRAY, GRAY_DIM, FONT_DISPLAY, FONT_BODY, btn } from "../tokens";

const TEL = "5142375792";
const TEL_DISPLAY = "(514) 237-5792";
const TEL_HREF = `tel:${TEL}`;

const VILLES = [
  "Sainte-Catherine","La Prairie","Candiac","Delson","Châteauguay",
  "Saint-Constant","Sainte-Martine","Mercier","Beauharnois","Saint-Isidore",
  "Saint-Rémi","Saint-Mathieu","Brossard","Saint-Lambert","Greenfield Park",
  "Longueuil","Saint-Hubert",
];

// Enregistre un clic d'appel dans GA4 / Google Ads si gtag est chargé
function trackCall() {
  const g = (window as any).gtag;
  if (typeof g === "function") {
    g("event", "phone_call_click", {
      event_category: "engagement",
      event_label: "reparation_a_domicile",
      // Pour une conversion Google Ads, décommentez et remplacez :
      // send_to: "AW-XXXXXXXXX/XXXXXXXXXXXXXXXXXX",
    });
  }
}

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.32.57 3.58.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.29 21 3 13.71 3 4.5c0-.55.45-1 1-1H7.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.01L6.6 10.8z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      padding: "1.1rem 0",
    }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", textAlign: "left", background: "none", border: "none",
          cursor: "pointer", display: "flex", justifyContent: "space-between",
          alignItems: "center", gap: "1rem",
          fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: "1rem",
          color: WHITE, padding: 0,
        }}
      >
        {q}
        <span style={{ color: GREEN, fontSize: "1.4rem", lineHeight: 1, flexShrink: 0, transform: open ? "rotate(45deg)" : "none", transition: "transform 0.2s" }}>+</span>
      </button>
      {open && (
        <p style={{ fontFamily: FONT_BODY, fontSize: "0.93rem", color: GRAY, margin: "0.75rem 0 0", lineHeight: 1.65 }}>
          {a}
        </p>
      )}
    </div>
  );
}

export function RepADomicile() {
  const [hov, setHov] = useState(false);

  return (
    <PageWrapper
      title="Réparation à domicile — Rive-Sud de Montréal | CeLL&Ordi"
      description="Service mobile de réparation de cellulaires et ordinateurs sur la Rive-Sud de Montréal. Intervention dans votre véhicule, ramassage ou livraison. 17 villes desservies."
    >

      {/* ── Schema JSON-LD ─────────────────────────────────────────────────── */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "CeLL&Ordi — Service à domicile",
        "telephone": "+15142375792",
        "areaServed": VILLES.map(v => ({ "@type": "City", "name": v })),
        "url": "https://cellordi.ca/reparation-a-domicile",
        "description": "Service mobile de réparation de cellulaires et ordinateurs sur la Rive-Sud de Montréal.",
      })}} />

      {/* ════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(160deg, ${NAVY} 0%, #0d1a30 100%)`,
        padding: "7rem 1.5rem 5rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Background glow */}
        <div style={{
          position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
          width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(109,212,0,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(109,212,0,0.1)", border: "1px solid rgba(109,212,0,0.25)",
            borderRadius: "50px", padding: "0.3rem 1rem", marginBottom: "1.8rem",
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: GREEN, display: "inline-block" }} />
            <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", color: GREEN, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Service mobile · Rive-Sud de Montréal
            </span>
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: FONT_DISPLAY, fontWeight: 900,
            fontSize: "clamp(2.4rem, 6vw, 4rem)", color: WHITE,
            lineHeight: 1.08, letterSpacing: "-0.02em",
            margin: "0 0 1.2rem",
          }}>
            Réparation à domicile —<br />
            <span style={{ color: GREEN }}>on se déplace chez vous</span>
          </h1>

          <p style={{
            fontFamily: FONT_BODY, fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
            color: GRAY, lineHeight: 1.65, margin: "0 auto 2.4rem",
            maxWidth: "580px",
          }}>
            Cellulaire ou ordinateur en panne ? Notre technicien intervient directement
            dans votre véhicule, à votre porte ou récupère votre appareil.
            Pas de déplacement requis de votre part.
          </p>

          {/* CTA */}
          <a
            href={TEL_HREF}
            onClick={trackCall}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
              ...btn(hov ? GREEN_GLOW : GREEN, NAVY),
              display: "inline-flex", alignItems: "center", gap: "0.6rem",
              fontSize: "1.15rem", padding: "1rem 2.4rem",
              borderRadius: "10px", fontWeight: 700,
            }}
          >
            <PhoneIcon /> Appeler : {TEL_DISPLAY}
          </a>

          <p style={{ fontFamily: FONT_BODY, fontSize: "0.8rem", color: GRAY_DIM, marginTop: "0.9rem" }}>
            Lun–Ven 10h–19h · Sam 11h–19h · Réponse rapide par texto
          </p>

          {/* Trust bar */}
          <div style={{
            display: "flex", flexWrap: "wrap", justifyContent: "center",
            gap: "1.2rem 2rem", marginTop: "2.8rem",
          }}>
            {[
              "17 villes desservies",
              "Intervention le jour même",
              "Devis sans frais",
              "Pièces de qualité",
            ].map(t => (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                <CheckIcon />
                <span style={{ fontFamily: FONT_BODY, fontSize: "0.88rem", color: GRAY }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          COMMENT ÇA MARCHE
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: NAVY_MID, padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={{
              fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700,
              color: GREEN, letterSpacing: "0.12em", textTransform: "uppercase",
            }}>Processus</span>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontWeight: 900,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: WHITE,
              margin: "0.5rem 0 0", letterSpacing: "-0.01em",
            }}>
              Simple. Rapide. Sans déplacement.
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="rad-steps">
            {[
              { num: "01", title: "Appelez ou réservez", desc: "Décrivez votre problème par téléphone ou texto. On évalue ensemble la meilleure option pour vous." },
              { num: "02", title: "On vient à vous", desc: "Le technicien se déplace à votre adresse — stationnement, domicile, bureau ou lieu de travail." },
              { num: "03", title: "Réparation effectuée", desc: "L'intervention se fait sur place, devant vous, avec les pièces appropriées. Paiement à la fin." },
            ].map(step => (
              <div key={step.num} style={{
                background: NAVY, border: "1px solid rgba(109,212,0,0.1)",
                borderRadius: "12px", padding: "1.8rem",
              }}>
                <div style={{
                  fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: "2.5rem",
                  color: "rgba(109,212,0,0.18)", lineHeight: 1, marginBottom: "1rem",
                  letterSpacing: "-0.04em",
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.05rem", color: WHITE, margin: "0 0 0.5rem" }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.88rem", color: GRAY, lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          OPTIONS DE SERVICE
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: NAVY, padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontWeight: 900,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: WHITE,
              margin: 0, letterSpacing: "-0.01em",
            }}>
              Trois façons de vous servir
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }} className="rad-options">
            {[
              {
                icon: "🚗",
                title: "Dans votre véhicule",
                items: [
                  "Stationnement de votre choix",
                  "Réparation complète en ~1h",
                  "Pas besoin de bouger",
                  "Idéal pendant votre pause",
                ],
              },
              {
                icon: "📦",
                title: "Ramassage et livraison",
                items: [
                  "On vient chercher l'appareil",
                  "Réparation à l'atelier",
                  "Livraison à votre adresse",
                  "Idéal pour les réparations complexes",
                ],
              },
              {
                icon: "🏠",
                title: "À domicile ou au bureau",
                items: [
                  "Intervention à votre adresse",
                  "Votre agenda, pas le nôtre",
                  "Réparation dans votre espace",
                  "Famille ou équipe accompagnée",
                ],
              },
            ].map(opt => (
              <div key={opt.title} style={{
                background: NAVY_MID, border: "1px solid rgba(109,212,0,0.12)",
                borderRadius: "12px", padding: "1.8rem",
              }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.9rem" }}>{opt.icon}</div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.05rem", color: WHITE, margin: "0 0 1rem" }}>
                  {opt.title}
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {opt.items.map(item => (
                    <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}>
                      <CheckIcon />
                      <span style={{ fontFamily: FONT_BODY, fontSize: "0.87rem", color: GRAY, lineHeight: 1.5 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA intermédiaire */}
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a
              href={TEL_HREF}
              onClick={trackCall}
              style={{
                ...btn(GREEN, NAVY),
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                fontSize: "1rem", padding: "0.9rem 2rem", borderRadius: "8px",
              }}
            >
              <PhoneIcon /> Prendre rendez-vous
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          17 VILLES
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: NAVY_MID, padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <span style={{
            fontFamily: FONT_DISPLAY, fontSize: "0.75rem", fontWeight: 700,
            color: GREEN, letterSpacing: "0.12em", textTransform: "uppercase",
          }}>Zone de couverture</span>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontWeight: 900,
            fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: WHITE,
            margin: "0.5rem 0 0.6rem", letterSpacing: "-0.01em",
          }}>
            17 villes sur la Rive-Sud
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontSize: "0.93rem", color: GRAY, marginBottom: "2.4rem" }}>
            Nous intervenons dans toutes les municipalités suivantes.
            Votre ville n'est pas dans la liste ? Appelez — on s'adapte.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "center" }}>
            {VILLES.map(v => (
              <span key={v} style={{
                fontFamily: FONT_BODY, fontSize: "0.88rem", color: v === "Sainte-Catherine" ? GREEN : GRAY,
                background: v === "Sainte-Catherine" ? "rgba(109,212,0,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${v === "Sainte-Catherine" ? "rgba(109,212,0,0.3)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: "50px", padding: "0.3rem 0.9rem",
              }}>
                {v}{v === "Sainte-Catherine" ? " ★" : ""}
              </span>
            ))}
          </div>
          <p style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: GRAY_DIM, marginTop: "1.2rem" }}>
            ★ Notre atelier principal
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          FAQ
      ════════════════════════════════════════════════════════ */}
      <section style={{ background: NAVY, padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <h2 style={{
              fontFamily: FONT_DISPLAY, fontWeight: 900,
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)", color: WHITE,
              margin: 0, letterSpacing: "-0.01em",
            }}>
              Questions fréquentes
            </h2>
          </div>
          {[
            {
              q: "Quels appareils peut-on traiter à domicile ?",
              a: "Cellulaires (iPhone, Samsung, Pixel, etc.), tablettes, ordinateurs portables et de bureau. La majorité des interventions — remplacement d'écran, batterie, clavier, connecteur — se font sur place en moins de deux heures.",
            },
            {
              q: "Y a-t-il des frais de déplacement ?",
              a: "Non. Le déplacement est inclus dans le coût de la réparation. Un devis vous est communiqué avant tout engagement.",
            },
            {
              q: "Comment se passe le paiement ?",
              a: "Le paiement s'effectue à la fin de l'intervention, une fois le travail vérifié avec vous. Comptant, carte de crédit ou débit acceptés.",
            },
            {
              q: "Est-ce qu'on peut faire le service sans rendez-vous ?",
              a: "Appelez au (514) 237-5792 — si un technicien est disponible dans votre secteur le même jour, on organise ça directement.",
            },
          ].map(item => (
            <FaqItem key={item.q} {...item} />
          ))}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CTA FINAL
      ════════════════════════════════════════════════════════ */}
      <section style={{
        background: `linear-gradient(160deg, rgba(109,212,0,0.09) 0%, ${NAVY_MID} 100%)`,
        border: "1px solid rgba(109,212,0,0.15)",
        borderLeft: "none", borderRight: "none",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <h2 style={{
            fontFamily: FONT_DISPLAY, fontWeight: 900,
            fontSize: "clamp(1.8rem, 4vw, 2.6rem)", color: WHITE,
            margin: "0 0 0.8rem", letterSpacing: "-0.02em",
          }}>
            Prêt à faire réparer votre appareil ?
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontSize: "1rem", color: GRAY, marginBottom: "2rem", lineHeight: 1.6 }}>
            Un appel suffit. On évalue votre situation et on planifie l'intervention au moment qui vous convient.
          </p>
          <a
            href={TEL_HREF}
            onClick={trackCall}
            style={{
              ...btn(GREEN, NAVY),
              display: "inline-flex", alignItems: "center", gap: "0.65rem",
              fontSize: "1.2rem", padding: "1.1rem 2.6rem",
              borderRadius: "10px", fontWeight: 800,
            }}
          >
            <PhoneIcon /> {TEL_DISPLAY}
          </a>
          <p style={{ fontFamily: FONT_BODY, fontSize: "0.8rem", color: GRAY_DIM, marginTop: "1rem" }}>
            Ou envoyez un texto — on répond rapidement.
          </p>
        </div>
      </section>

      <style>{`
        @media (max-width: 700px) {
          .rad-steps  { grid-template-columns: 1fr !important; }
          .rad-options { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 900px) {
          .rad-steps  { grid-template-columns: 1fr 1fr !important; }
          .rad-options { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </PageWrapper>
  );
}
