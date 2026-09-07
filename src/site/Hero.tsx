// Hero.tsx — seção de abertura do Home.tsx, Direção A ("Progresso mensurável")
//
// Pressupostos assumidos (ajuste ao que já existe no projeto):
// - A fonte Manrope já está carregada globalmente (@font-face ou <link>).
// - O projeto já usa GSAP (import gsap from "gsap"), como descrito no site atual.
// - As cores abaixo são um ponto de partida — troque pelos tokens reais do
//   projeto se já existirem variáveis de design definidas em outro lugar.
// - O mostrador aqui é uma versão simplificada em SVG, só para o hero.
//   Se preferir, troque pelo componente real <TimerDial /> do app.

import type { ReactNode } from "react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import type { Pagina } from "./SiteShell";
import "./Hero.css";

type Area = {
  key: string;
  label: string;
  copy: string;
  icon: ReactNode;
};

interface HeroProps {
  setPagina?: (p: Pagina) => void;
}

export default function Hero({ setPagina }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [".hero-kicker", ".hero-title-line", ".hero-subhead", ".hero-ctas", ".hero-area"],
          { opacity: 1, y: 0, scale: 1 }
        );
        gsap.set(".hero-dial-arc", { strokeDashoffset: 118 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-kicker", { opacity: 0, y: 10, duration: 0.5 })
        .from(
          ".hero-title-line",
          { opacity: 0, y: 26, duration: 0.7, stagger: 0.08 },
          "-=0.25"
        )
        .from(".hero-subhead", { opacity: 0, y: 14, duration: 0.6 }, "-=0.35")
        .from(".hero-ctas", { opacity: 0, y: 10, duration: 0.5 }, "-=0.3")
        .fromTo(
          ".hero-dial-arc",
          { strokeDashoffset: 339 },
          { strokeDashoffset: 118, duration: 1.1, ease: "power2.inOut" },
          "-=0.4"
        )
        .from(
          ".hero-area",
          { opacity: 0, y: 8, scale: 0.94, duration: 0.4, stagger: 0.08 },
          "-=0.6"
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const areas: Area[] = [
    {
      key: "estudo",
      label: "Estudo",
      copy: "Pomodoro pra matérias, provas e projetos.",
      icon: <BookIcon />,
    },
    {
      key: "dev",
      label: "Dev",
      copy: "Tempo de código que vira parte do seu placar.",
      icon: <CodeIcon />,
    },
    {
      key: "fisico",
      label: "Físico",
      copy: "Corridas e treinos do Strava, contando pontos.",
      icon: <PulseIcon />,
    },
    {
      key: "xadrez",
      label: "Xadrez",
      copy: "Partidas do Chess.com e Lichess, sincronizadas.",
      icon: <PawnIcon />,
    },
  ];

  return (
    <section className="hero" ref={rootRef}>
      <div className="hero-copy">
        <p className="hero-kicker">Foco, medido.</p>
        <h1 className="hero-title">
          <span className="hero-title-line">25 minutos de cada vez.</span>
          <span className="hero-title-line">
            O que for que você está construindo.
          </span>
        </h1>
        <p className="hero-subhead">
          Estudo, código, treino, xadrez — Focus transforma cada bloco de
          atenção em progresso que você pode ver.
        </p>
        <div className="hero-ctas">
          <a
            href="#comecar"
            onClick={() => setPagina?.('Get started')}
            className="hero-cta hero-cta--primary cursor-pointer"
          >
            Começar a focar
          </a>
          <a
            href="#metodo"
            onClick={() => setPagina?.('Method')}
            className="hero-cta hero-cta--secondary cursor-pointer"
          >
            Ver como funciona
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glass">
          <svg className="hero-dial" viewBox="0 0 120 120" width="180" height="180">
            <circle
              cx="60"
              cy="60"
              r="54"
              className="hero-dial-track"
              fill="none"
              strokeWidth="2"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              className="hero-dial-arc"
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="339"
              transform="rotate(-90 60 60)"
            />
          </svg>

          <div className="hero-areas">
            {areas.map((area) => (
              <div className="hero-area" key={area.key}>
                <span className="hero-area-icon">{area.icon}</span>
                <div>
                  <p className="hero-area-label">{area.label}</p>
                  <p className="hero-area-copy">{area.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 5.5C4 4.7 4.7 4 5.5 4H12v16H5.5A1.5 1.5 0 0 1 4 18.5v-13Z" />
      <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H12v16h6.5c.8 0 1.5-.7 1.5-1.5v-13Z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18-6-6 6-6" />
      <path d="m15 6 6 6-6 6" />
    </svg>
  );
}

function PulseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12h4l2-7 4 14 2-7h6" />
    </svg>
  );
}

function PawnIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="6" r="2.4" />
      <path d="M9.5 11.5h5l1.5 4h-8l1.5-4Z" />
      <path d="M7 19.5h10" />
    </svg>
  );
}
