"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Cctv, CloudSunRain, Droplets, type LucideIcon } from "lucide-react";

/* Baykat AI : l'agent IA de SOTILMA sur WhatsApp (nouveau produit),
   mis en avant juste sous la bannière de l'accueil (ancre #baykat-ai). */

const BLUE = "#1E72B8";

const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=221770982290&text=${encodeURIComponent(
  "Bonjour Sotilma, je vous contacte depuis votre site internet : j'aimerais découvrir Baykat AI.",
)}`;

const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Droplets,
    title: "Pilote vos pompes et vannes",
    text: "Allumez une pompe ou ouvrez une vanne en un message, où que vous soyez.",
  },
  {
    icon: Cctv,
    title: "Surveille vos caméras",
    text: "Un rapport à 7 h et à 20 h, et une alerte avec photo si quelqu'un passe la nuit.",
  },
  {
    icon: CloudSunRain,
    title: "Conseille votre arrosage",
    text: "Chaque jour, le bon moment pour arroser selon la météo de votre ferme.",
  },
];

export default function BaykatAISection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  // Pas de zoom au survol si le visiteur a demandé moins d'animations
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="baykat-ai"
      ref={ref}
      className="relative overflow-hidden scroll-mt-20"
      style={{ backgroundColor: "#FFF", borderTop: "1px solid #E8ECF1" }}
    >
      <div
        className="pointer-events-none absolute -right-40 -top-40 rounded-full"
        style={{ width: 520, height: 520, border: "1px solid rgba(30,114,184,0.08)" }}
      />
      <div className="relative mx-auto max-w-6xl px-0 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Téléphone : titre, carte, puis les 3 points. Ordinateur : titre et points à gauche, carte à droite */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14 lg:gap-y-9">
          {/* Titre */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-start-1 lg:row-start-1 lg:self-end"
            >
              <span
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "#1E72B8" }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: "#1E72B8" }} />
                Nouveau
              </span>
              <h2
                className="mt-5 font-black leading-none"
                style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", letterSpacing: "-0.02em", color: "#1E72B8", fontWeight: 900, lineHeight: 1 }}
              >
                Baykat AI
              </h2>
              <div
                className="mt-4 max-w-xl font-medium"
                style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.45rem)", lineHeight: 1.4, color: "#111827" }}
              >
                L&apos;agent IA de votre ferme, directement sur WhatsApp.
              </div>
              <div className="mt-4 max-w-xl" style={{ color: "#5A6B7A", lineHeight: 1.8 }}>
                Plus besoin d&apos;application : Baykat AI pilote vos équipements SOTILMA, surveille vos caméras et
                vous conseille chaque jour, dans un simple message, en français ou en wolof.
              </div>
            </motion.div>

          {/* Les 3 points */}
            <div className="grid gap-4 lg:col-start-1 lg:row-start-2 lg:self-start">
              {FEATURES.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.07 }}
                  className="flex gap-3 rounded-xl p-4"
                  style={{ backgroundColor: "#F5F9FD", border: "1px solid #E0ECF8" }}
                >
                  <span className="flex shrink-0 pt-0.5" style={{ color: "#1E72B8" }} aria-hidden>
                    <f.icon size={24} strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "#111827" }}>{f.title}</div>
                    <div className="mt-1 text-[0.82rem]" style={{ color: "#5A6B7A", lineHeight: 1.6 }}>
                      {f.text}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          {/* Carte : mascotte Baykat AI avec un agriculteur. Apparition (zoom léger) ; zoom de l'image au survol */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
            animate={inView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="row-start-2 mx-auto w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[480px] lg:self-center"
          >
            <div
              className="w-full overflow-hidden rounded-3xl"
              style={{ backgroundColor: BLUE, boxShadow: "0 20px 50px rgba(30,114,184,0.25)" }}
            >
              <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1 / 1" }}>
                <motion.div
                  whileHover={reduceMotion ? undefined : { scale: 1.04 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/baykat-ai.jpg"
                    alt="Un agriculteur échange avec Baykat AI, l'agent IA de SOTILMA, sur son téléphone"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 90vw, 480px"
                  />
                </motion.div>
              </div>
              <div className="px-6 pb-6 pt-5 sm:px-7">
                <div className="font-bold" style={{ color: "#FFF", fontSize: "1.25rem", lineHeight: 1.3 }}>
                  Disponible 24&nbsp;h/24, 7&nbsp;j/7
                </div>
                <div className="mt-1 text-sm" style={{ color: "rgba(255,255,255,0.88)", lineHeight: 1.6 }}>
                  sur WhatsApp, en français et en wolof
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center rounded-full py-3.5 text-sm font-semibold transition-all hover:opacity-90"
                  style={{ backgroundColor: "#FFF", color: BLUE }}
                >
                  Découvrir Baykat AI
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
