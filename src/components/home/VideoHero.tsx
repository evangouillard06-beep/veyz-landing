"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/config";
import "./video-hero.css";

// Accueil Veyz — splash plein ecran clair avec video de fond.
// Design minimal aux couleurs du site (periwinkle/cyan sur clair).
// Animations d'entree via framer-motion, sobres et echelonnees.

const EASE = [0.16, 1, 0.3, 1] as const;

// Logo : deux rectangles arrondis inclines a -35deg, remplis du degrade de marque.
function LogoMark() {
  return (
    <svg className="vh-logoMark" viewBox="0 0 32 32" aria-hidden>
      <defs>
        <linearGradient id="veyzGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8c93f7" />
          <stop offset="1" stopColor="#74e2f2" />
        </linearGradient>
      </defs>
      <g transform="rotate(-35 16 16)" fill="url(#veyzGrad)">
        <rect x="9" y="4" width="6" height="24" rx="3" />
        <rect x="17" y="4" width="6" height="24" rx="3" />
      </g>
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function DotGridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <circle cx="7" cy="7" r="2" />
      <circle cx="17" cy="7" r="2" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}

export default function VideoHero() {
  return (
    <div className="vh-root">
      {/* Video de fond */}
      <motion.div
        className="vh-videoWrap"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: EASE }}
      >
        <video
          className="vh-video"
          autoPlay
          muted
          loop
          playsInline
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
        />
      </motion.div>

      {/* Navbar */}
      <motion.nav
        className="vh-nav"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="vh-navLeft">
          <Link href="/" className="vh-logo" aria-label="Veyz, accueil">
            <LogoMark />
            <span className="vh-brand">Veyz</span>
          </Link>

          <Link href={siteConfig.ctaHref} className="vh-menuBtn" aria-label="Menu">
            <span className="vh-menuDot"><PlusIcon /></span>
            <span className="vh-menuLabel">Menu</span>
          </Link>

          <div className="vh-tags">
            <span>Automatisation IA</span>
            <span className="vh-sep" />
            <span>Sur-mesure</span>
          </div>
        </div>

        <div className="vh-navRight">
          <Link href="/methode" className="vh-rightPill">
            <span className="vh-rightDot"><DotGridIcon /></span>
            <span className="vh-rightLabel">
              {siteConfig.area.city} · {siteConfig.area.department}
            </span>
          </Link>
        </div>
      </motion.nav>

      {/* Contenu bas */}
      <motion.div
        className="vh-footer"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
      >
        <div className="vh-footerLeft">
          <motion.span
            className="vh-subtitle"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          >
            <span className="vh-subDot" />
            Agence IA sur-mesure · Immobilier
          </motion.span>

          <motion.h1
            className="vh-heading"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          >
            Une agence IA <em>sur-mesure</em>,<br />taillée pour la vôtre.
          </motion.h1>

          <motion.div
            className="vh-actions"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1, ease: EASE }}
          >
            <Link href={siteConfig.ctaHref} className="vh-btn vh-btnPrimary">
              {siteConfig.ctaLabel}
            </Link>
            <Link href="/methode" className="vh-btn vh-btnGhost">
              Voir nos capacités
            </Link>
          </motion.div>
        </div>

        <div className="vh-footerRight">
          <div className="vh-chips">
            <span className="vh-chip">Emails</span>
            <span className="vh-chip">Relances</span>
            <span className="vh-chip">Annonces</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
