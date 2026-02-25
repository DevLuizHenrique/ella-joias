"use client";

import { useState, useEffect, useRef } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  price: string;
  tag: string;
  emoji: string;
}

interface Testimonial {
  name: string;
  text: string;
  stars: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const products: Product[] = [
  {
    id: 1,
    name: "Anel Lua Crescente",
    price: "R$ 89,90",
    tag: "Mais Vendido",
    emoji: "🌙",
  },
  {
    id: 2,
    name: "Colar Estrela Cadente",
    price: "R$ 129,90",
    tag: "Novo",
    emoji: "⭐",
  },
  {
    id: 3,
    name: "Brinco Constelação",
    price: "R$ 74,90",
    tag: "Exclusivo",
    emoji: "✨",
  },
  {
    id: 4,
    name: "Pulseira Órbita",
    price: "R$ 99,90",
    tag: "Destaque",
    emoji: "💫",
  },
  {
    id: 5,
    name: "Pingente Coração",
    price: "R$ 59,90",
    tag: "Clássico",
    emoji: "💖",
  },
  {
    id: 6,
    name: "Anel Infinito",
    price: "R$ 84,90",
    tag: "Tendência",
    emoji: "♾️",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Ana Lima",
    text: "As joias são lindas e chegaram super bem embaladas. Uso todo dia o meu anel!",
    stars: 5,
  },
  {
    name: "Carla Mendes",
    text: "Qualidade incrível para prata 925. Já comprei 3 vezes e recomendo sempre!",
    stars: 5,
  },
  {
    name: "Julia Santos",
    text: "O colar estrela cadente é exatamente igual às fotos. Apaixonada! 💕",
    stars: 5,
  },
];

// ─── Sparkle Component ────────────────────────────────────────────────────────
function Sparkles() {
  return (
    <div className="sparkles-container" aria-hidden>
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
            fontSize: `${8 + Math.random() * 12}px`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function EllaJoiasLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Great+Vibes&family=Jost:wght@200;300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --black: #060608;
          --deep: #0d0b10;
          --card: #13101a;
          --border: rgba(255,182,210,0.15);
          --pink: #f4a7c0;
          --pink-bright: #ff85b3;
          --pink-pale: #ffd6e7;
          --silver: #d8d8e8;
          --silver-bright: #f0f0ff;
          --accent: #c9b8ff;
          --text: #e8e0f0;
          --muted: rgba(232,224,240,0.5);
          --font-display: 'Great Vibes', cursive;
          --font-serif: 'Cormorant Garamond', serif;
          --font-sans: 'Jost', sans-serif;
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--black);
          color: var(--text);
          font-family: var(--font-sans);
          font-weight: 300;
          overflow-x: hidden;
          cursor: default;
        }

        /* ── Scrollbar ── */
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--black); }
        ::-webkit-scrollbar-thumb { background: var(--pink); border-radius: 2px; }

        /* ── Sparkles ── */
        .sparkles-container {
          position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1;
        }
        .sparkle {
          position: absolute;
          color: var(--pink-pale);
          opacity: 0;
          animation: twinkle var(--dur, 3s) ease-in-out infinite;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0.5) rotate(0deg); }
          50% { opacity: 0.8; transform: scale(1.2) rotate(20deg); }
        }

        /* ── Navigation ── */
        nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 20px 40px;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.4s ease;
          background: ${scrollY > 60 ? "rgba(6,6,8,0.92)" : "transparent"};
          backdrop-filter: ${scrollY > 60 ? "blur(20px)" : "none"};
          border-bottom: ${scrollY > 60 ? "1px solid var(--border)" : "none"};
        }

        .nav-logo {
          font-family: var(--font-display);
          font-size: 2rem;
          color: var(--pink);
          text-decoration: none;
          letter-spacing: 1px;
        }
        .nav-logo span { color: var(--silver-bright); font-family: var(--font-sans); font-size: 0.65rem; letter-spacing: 6px; text-transform: uppercase; display: block; margin-top: -8px; font-weight: 200; }

        .nav-links { display: flex; gap: 36px; list-style: none; }
        .nav-links a { color: var(--muted); text-decoration: none; font-size: 0.78rem; letter-spacing: 3px; text-transform: uppercase; transition: color 0.3s; font-weight: 300; }
        .nav-links a:hover { color: var(--pink); }

        .nav-cta {
          background: transparent;
          border: 1px solid var(--pink);
          color: var(--pink);
          padding: 9px 24px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 300;
        }
        .nav-cta:hover { background: var(--pink); color: var(--black); }

        /* ── Hero ── */
        .hero {
          min-height: 100vh;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          position: relative;
          overflow: hidden;
          text-align: center;
          padding: 120px 20px 80px;
        }

        .hero-bg {
          position: absolute; inset: 0; z-index: 0;
          background: radial-gradient(ellipse 80% 60% at 50% 40%, rgba(244,167,192,0.08) 0%, transparent 70%),
                      radial-gradient(ellipse 50% 40% at 20% 80%, rgba(201,184,255,0.06) 0%, transparent 60%),
                      radial-gradient(ellipse 40% 30% at 80% 20%, rgba(201,184,255,0.05) 0%, transparent 50%);
        }

        .orbit-symbol {
          position: relative;
          width: 200px; height: 200px;
          margin: 0 auto 48px;
          z-index: 2;
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-16px); }
        }

        .orbit-heart {
          width: 120px; height: 120px;
          background: var(--pink);
          clip-path: path('M60 20 C60 20 20 -10 0 20 C-20 50 0 80 60 110 C120 80 140 50 120 20 C100 -10 60 20 60 20Z');
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -52%);
          filter: drop-shadow(0 0 30px rgba(244,167,192,0.5));
        }

        .orbit-ring {
          position: absolute;
          width: 180px; height: 50px;
          border: 2px solid rgba(255,255,255,0.7);
          border-radius: 50%;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%) rotateX(70deg);
          box-shadow: 0 0 20px rgba(255,255,255,0.3);
        }

        .hero-tagline {
          font-family: var(--font-serif);
          font-size: clamp(0.85rem, 2vw, 1rem);
          letter-spacing: 6px;
          text-transform: uppercase;
          color: var(--pink);
          font-weight: 300;
          font-style: italic;
          margin-bottom: 24px;
          z-index: 2;
          position: relative;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards 0.3s;
        }

        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(5rem, 15vw, 11rem);
          line-height: 0.85;
          color: var(--pink-pale);
          z-index: 2;
          position: relative;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards 0.5s;
          filter: drop-shadow(0 0 40px rgba(244,167,192,0.25));
        }

        .hero-subtitle {
          font-family: var(--font-sans);
          font-size: clamp(0.6rem, 1.5vw, 0.75rem);
          letter-spacing: 10px;
          text-transform: uppercase;
          color: var(--silver);
          font-weight: 200;
          margin-top: 8px;
          z-index: 2;
          position: relative;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards 0.7s;
        }

        .hero-desc {
          font-family: var(--font-serif);
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: var(--muted);
          font-style: italic;
          max-width: 420px;
          line-height: 1.8;
          margin: 40px auto 0;
          z-index: 2;
          position: relative;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards 0.9s;
        }

        .hero-actions {
          display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;
          margin-top: 48px;
          z-index: 2; position: relative;
          opacity: 0;
          animation: fadeUp 0.8s ease forwards 1.1s;
        }

        .btn-primary {
          background: var(--pink);
          color: var(--black);
          border: none;
          padding: 16px 40px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          font-weight: 400;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }
        .btn-primary::before {
          content: '';
          position: absolute; top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.5s;
        }
        .btn-primary:hover::before { left: 100%; }
        .btn-primary:hover { background: var(--pink-bright); transform: translateY(-2px); box-shadow: 0 8px 30px rgba(244,167,192,0.4); }

        .btn-secondary {
          background: transparent;
          color: var(--silver);
          border: 1px solid rgba(216,216,232,0.3);
          padding: 16px 40px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          font-weight: 300;
          transition: all 0.3s;
        }
        .btn-secondary:hover { border-color: var(--silver); color: var(--silver-bright); transform: translateY(-2px); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .scroll-indicator {
          position: absolute;
          bottom: 40px; left: 50%;
          transform: translateX(-50%);
          z-index: 2;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          opacity: 0.4;
          animation: fadeUp 1s ease forwards 1.5s, pulse 2s ease-in-out infinite 2.5s;
        }
        .scroll-indicator span { font-size: 0.6rem; letter-spacing: 4px; text-transform: uppercase; color: var(--muted); }
        .scroll-line { width: 1px; height: 40px; background: linear-gradient(to bottom, transparent, var(--pink)); animation: scrollLine 2s ease-in-out infinite; }
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.7; } }

        /* ── Trust Bar ── */
        .trust-bar {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 28px 40px;
          display: flex; justify-content: center; gap: clamp(24px, 6vw, 80px); flex-wrap: wrap;
          background: rgba(13,11,16,0.8);
        }
        .trust-item {
          display: flex; align-items: center; gap: 10px;
          font-size: 0.75rem; letter-spacing: 2px; text-transform: uppercase;
          color: var(--muted); font-weight: 300;
        }
        .trust-item span:first-child { color: var(--pink); font-size: 1rem; }

        /* ── Section ── */
        section { padding: clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px); position: relative; }

        .section-eyebrow {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 0.85rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--pink);
          display: block;
          margin-bottom: 16px;
          font-weight: 300;
        }

        .section-title {
          font-family: var(--font-serif);
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 300;
          line-height: 1.1;
          color: var(--silver-bright);
          letter-spacing: -0.5px;
        }

        .section-title em {
          font-style: italic;
          color: var(--pink-pale);
          font-weight: 300;
        }

        /* ── Products ── */
        .products-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1px;
          border: 1px solid var(--border);
          max-width: 1200px;
          margin: 0 auto;
        }

        .product-card {
          background: var(--card);
          padding: 40px 32px;
          cursor: pointer;
          transition: all 0.4s ease;
          border: 1px solid transparent;
          position: relative;
          overflow: hidden;
          display: flex; flex-direction: column;
        }

        .product-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--pink), transparent);
          transform: scaleX(0);
          transition: transform 0.4s;
        }

        .product-card:hover::before { transform: scaleX(1); }
        .product-card:hover { background: #1a1524; border-color: var(--border); transform: translateY(-4px); }

        .product-emoji {
          font-size: 2.5rem;
          margin-bottom: 20px;
          display: block;
          filter: drop-shadow(0 0 10px rgba(244,167,192,0.4));
        }

        .product-tag {
          display: inline-block;
          padding: 3px 10px;
          border: 1px solid var(--pink);
          color: var(--pink);
          font-size: 0.6rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 12px;
          font-weight: 300;
        }

        .product-name {
          font-family: var(--font-serif);
          font-size: 1.3rem;
          font-weight: 300;
          color: var(--silver-bright);
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .product-material {
          font-size: 0.7rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 24px;
          font-weight: 200;
        }

        .product-footer {
          display: flex; align-items: center; justify-content: space-between;
          margin-top: auto;
        }

        .product-price {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          color: var(--pink);
          font-weight: 300;
        }

        .product-btn {
          background: transparent;
          border: 1px solid rgba(244,167,192,0.3);
          color: var(--pink);
          width: 38px; height: 38px;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 1.1rem;
          transition: all 0.3s;
        }
        .product-btn:hover { background: var(--pink); color: var(--black); }

        /* ── Story ── */
        .story-section {
          background: var(--deep);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .story-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .story-visual {
          position: relative;
          height: 400px;
          display: flex; align-items: center; justify-content: center;
        }

        .story-circle {
          width: 300px; height: 300px;
          border-radius: 50%;
          border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          animation: spin 20s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .story-circle-inner {
          width: 220px; height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(244,167,192,0.12) 0%, transparent 70%);
          border: 1px solid rgba(244,167,192,0.2);
          display: flex; align-items: center; justify-content: center;
          animation: spin 20s linear infinite reverse;
        }

        .story-center {
          font-family: var(--font-display);
          font-size: 3rem;
          color: var(--pink);
          filter: drop-shadow(0 0 20px rgba(244,167,192,0.6));
          animation: spin 20s linear infinite;
        }

        .story-dot {
          position: absolute;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--pink);
          top: -4px; left: 50%;
          transform: translateX(-50%);
          box-shadow: 0 0 12px var(--pink);
        }

        .story-text p {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-style: italic;
          color: var(--muted);
          line-height: 1.9;
          margin-bottom: 20px;
        }

        .story-signature {
          font-family: var(--font-display);
          font-size: 2.5rem;
          color: var(--pink);
          margin-top: 32px;
        }

        /* ── Testimonials ── */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
          max-width: 1100px;
          margin: 60px auto 0;
        }

        .testimonial-card {
          background: var(--card);
          border: 1px solid var(--border);
          padding: 36px 32px;
          position: relative;
          transition: all 0.3s;
        }
        .testimonial-card:hover { border-color: rgba(244,167,192,0.3); transform: translateY(-4px); }

        .testimonial-quote {
          font-family: var(--font-display);
          font-size: 4rem;
          color: var(--pink);
          opacity: 0.2;
          position: absolute;
          top: 16px; left: 24px;
          line-height: 1;
        }

        .testimonial-stars {
          color: var(--pink);
          font-size: 0.85rem;
          margin-bottom: 16px;
          letter-spacing: 3px;
        }

        .testimonial-text {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-style: italic;
          color: var(--muted);
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .testimonial-name {
          font-size: 0.7rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--silver);
          font-weight: 300;
        }

        /* ── CTA Section ── */
        .cta-section {
          text-align: center;
          background: var(--deep);
          border-top: 1px solid var(--border);
          position: relative;
          overflow: hidden;
        }

        .cta-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 60% 80% at 50% 50%, rgba(244,167,192,0.06) 0%, transparent 70%);
        }

        .cta-section .section-title { font-size: clamp(2rem, 6vw, 4rem); margin-bottom: 20px; }

        .cta-section p {
          font-family: var(--font-serif);
          font-style: italic;
          color: var(--muted);
          font-size: 1.1rem;
          margin-bottom: 48px;
        }

        /* ── Footer ── */
        footer {
          border-top: 1px solid var(--border);
          padding: 60px clamp(20px, 5vw, 80px) 40px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
        }

        .footer-brand .nav-logo { display: block; margin-bottom: 16px; }

        .footer-brand p {
          font-size: 0.8rem;
          color: var(--muted);
          line-height: 1.7;
          max-width: 260px;
          font-weight: 200;
        }

        .footer-col h4 {
          font-size: 0.65rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: var(--silver);
          margin-bottom: 20px;
          font-weight: 400;
        }

        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 10px; }
        .footer-col ul li a {
          color: var(--muted);
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 200;
          transition: color 0.2s;
        }
        .footer-col ul li a:hover { color: var(--pink); }

        .footer-bottom {
          border-top: 1px solid var(--border);
          padding: 24px clamp(20px, 5vw, 80px);
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 12px;
        }

        .footer-bottom p { font-size: 0.7rem; color: var(--muted); font-weight: 200; }
        .footer-prata {
          font-size: 0.65rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--pink);
          padding: 4px 12px;
          border: 1px solid var(--border);
          font-weight: 300;
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          nav { padding: 16px 20px; }
          .nav-links { display: none; }
          .story-inner { grid-template-columns: 1fr; gap: 40px; }
          .story-visual { height: 250px; }
          footer { grid-template-columns: 1fr; gap: 40px; }
          .footer-bottom { justify-content: center; text-align: center; }
          .trust-bar { gap: 20px; padding: 24px 20px; }
        }
      `}</style>

      {/* ── Nav ── */}
      <nav>
        <a href="#" className="nav-logo">
          Ella
          <span>Joias</span>
        </a>
        <ul className="nav-links">
          <li>
            <a href="#colecao">Coleção</a>
          </li>
          <li>
            <a href="#sobre">Sobre</a>
          </li>
          <li>
            <a href="#depoimentos">Depoimentos</a>
          </li>
          <li>
            <a href="#contato">Contato</a>
          </li>
        </ul>
        <button className="nav-cta">Comprar Agora</button>
      </nav>

      {/* ── Hero ── */}
      <div className="hero" ref={heroRef}>
        <div className="hero-bg" />
        <Sparkles />

        <div className="orbit-symbol">
          <div className="orbit-ring" />
          <div className="orbit-heart" />
        </div>

        <p className="hero-tagline">Joias que orbitam sentimentos</p>
        <h1 className="hero-title">Ella</h1>
        <p className="hero-subtitle">✦ Joias ✦ Prata 925 ✦</p>
        <p className="hero-desc">
          Peças únicas criadas para mulheres que carregam o universo dentro de
          si.
        </p>

        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() =>
              document
                .getElementById("colecao")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Ver Coleção
          </button>
          <button
            className="btn-secondary"
            onClick={() =>
              document
                .getElementById("sobre")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Nossa História
          </button>
        </div>

        <div className="scroll-indicator">
          <span>Rolar</span>
          <div className="scroll-line" />
        </div>
      </div>

      {/* ── Trust Bar ── */}
      <div className="trust-bar">
        <div className="trust-item">
          <span>✦</span>
          <span>Prata 925 Certificada</span>
        </div>
        <div className="trust-item">
          <span>✦</span>
          <span>Frete Grátis acima R$150</span>
        </div>
        <div className="trust-item">
          <span>✦</span>
          <span>Garantia 12 Meses</span>
        </div>
        <div className="trust-item">
          <span>✦</span>
          <span>Embalagem Exclusiva</span>
        </div>
      </div>

      {/* ── Products ── */}
      <section id="colecao">
        <div className="products-header">
          <em className="section-eyebrow">✦ Nova Coleção ✦</em>
          <h2 className="section-title">
            Peças que contam <em>histórias</em>
          </h2>
        </div>

        <div className="products-grid">
          {products.map((p) => (
            <div
              key={p.id}
              className="product-card"
              onMouseEnter={() => setActiveProduct(p.id)}
              onMouseLeave={() => setActiveProduct(null)}
            >
              <span className="product-emoji">{p.emoji}</span>
              <span className="product-tag">{p.tag}</span>
              <h3 className="product-name">{p.name}</h3>
              <p className="product-material">Prata 925 · Anti-alérgico</p>
              <div className="product-footer">
                <span className="product-price">{p.price}</span>
                <button className="product-btn">→</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Story ── */}
      <section className="story-section" id="sobre">
        <div className="story-inner">
          <div className="story-visual">
            <div className="story-circle">
              <div className="story-dot" />
              <div className="story-circle-inner">
                <span className="story-center">E</span>
              </div>
            </div>
          </div>
          <div className="story-text">
            <em className="section-eyebrow">Nossa história</em>
            <h2 className="section-title" style={{ marginBottom: "32px" }}>
              Feito com amor, <em>pra durar</em>
            </h2>
            <p>
              A Ella Joias nasceu da crença de que cada mulher merece carregar
              algo especial — uma peça que ressoa com quem ela é, com o que
              sente.
            </p>
            <p>
              Trabalhamos exclusivamente com prata 925, garantindo durabilidade,
              brilho eterno e conforto para usar todos os dias.
            </p>
            <div className="story-signature">Ella</div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="depoimentos">
        <div style={{ textAlign: "center", marginBottom: "0" }}>
          <em className="section-eyebrow">✦ Depoimentos ✦</em>
          <h2 className="section-title">
            O que dizem nossas <em>clientes</em>
          </h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-quote">"</div>
              <div className="testimonial-stars">{"★".repeat(t.stars)}</div>
              <p className="testimonial-text">{t.text}</p>
              <span className="testimonial-name">— {t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section" id="contato">
        <div className="cta-bg" />
        <Sparkles />
        <div style={{ position: "relative", zIndex: 2 }}>
          <em className="section-eyebrow">✦ Não perca ✦</em>
          <h2 className="section-title">
            Encontre sua <em>joia perfeita</em>
          </h2>
          <p>Cada peça é única. Cada mulher também.</p>
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button className="btn-primary">Ver Catálogo Completo</button>
            <button className="btn-secondary">Falar no Instagram</button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer>
        <div className="footer-brand">
          <a href="#" className="nav-logo">
            Ella
            <span>Joias</span>
          </a>
          <p>
            Joias de prata 925 feitas para mulheres que orbitam sentimentos.
            Cada peça conta uma história única.
          </p>
        </div>

        <div className="footer-col">
          <h4>Loja</h4>
          <ul>
            <li>
              <a href="#">Anéis</a>
            </li>
            <li>
              <a href="#">Colares</a>
            </li>
            <li>
              <a href="#">Brincos</a>
            </li>
            <li>
              <a href="#">Pulseiras</a>
            </li>
            <li>
              <a href="#">Pingentes</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Atendimento</h4>
          <ul>
            <li>
              <a href="#">Instagram</a>
            </li>
            <li>
              <a href="#">WhatsApp</a>
            </li>
            <li>
              <a href="#">Trocas & Devoluções</a>
            </li>
            <li>
              <a href="#">Tamanhos</a>
            </li>
            <li>
              <a href="#">Cuidados com Prata</a>
            </li>
          </ul>
        </div>
      </footer>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ella Joias · Todos os direitos reservados
        </p>
        <span className="footer-prata">✦ Prata 925</span>
      </div>
    </>
  );
}
