"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Position = { x: number; y: number };

const heartEmojis = ["💖", "💕", "💘", "💗", "💞", "❤️", "💓", "🥰"];

const photoFrames = [
  { src: "/photos/inicio-1.jpg", alt: "Recuerdo de cuando empezó su historia de amor" },
  { src: "/photos/inicio-2.jpg", alt: "Selfie de Veronica y Josué en sus primeros viajes" },
  { src: "/photos/inicio-3.jpg", alt: "Foto especial de sus primeros años juntos" },
  { src: "/photos/inicio-4.jpg", alt: "Aventura romántica en las dunas" },
  { src: "/photos/ahora-1.jpg", alt: "Veronica y Josué celebrando juntos actualmente" },
  { src: "/photos/ahora-2.jpg", alt: "Otra foto reciente y llena de amor" },
  { src: "/photos/ahora-3.jpg", alt: "Cena romántica en la actualidad" },
  { src: "/photos/ahora-4.jpg", alt: "Momento feliz de su presente" }
];

export default function Home() {
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState<Position | null>(null);
  const [heartsBurst, setHeartsBurst] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => ({
        id: i,
        emoji: heartEmojis[i % heartEmojis.length],
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 0.5}s`,
        duration: `${0.9 + Math.random() * 1.3}s`,
        size: `${1 + Math.random() * 1.8}rem`
      })),
    []
  );

  useEffect(() => {
    if (!accepted) return;
    setHeartsBurst(true);
    const timer = setTimeout(() => setHeartsBurst(false), 1700);
    return () => clearTimeout(timer);
  }, [accepted]);

  const moveNoButton = (cursorX?: number, cursorY?: number) => {
    if (!noBtnRef.current || accepted) return;

    const btn = noBtnRef.current;
    const rect = btn.getBoundingClientRect();
    const pad = 12;
    const maxX = window.innerWidth - rect.width - pad;
    const maxY = window.innerHeight - rect.height - pad;

    const currentX = noBtnPos?.x ?? rect.left;
    const currentY = noBtnPos?.y ?? rect.top;

    let targetX = Math.random() * Math.max(maxX - pad, 40) + pad;
    let targetY = Math.random() * Math.max(maxY - pad, 40) + pad;

    if (typeof cursorX === "number" && typeof cursorY === "number") {
      const awayX = currentX + (currentX - cursorX) * 0.9;
      const awayY = currentY + (currentY - cursorY) * 0.9;
      targetX = Math.min(Math.max(pad, awayX + (Math.random() - 0.5) * 90), maxX);
      targetY = Math.min(Math.max(pad, awayY + (Math.random() - 0.5) * 90), maxY);
    }

    setNoBtnPos({ x: targetX, y: targetY });
  };

  const maybeDodge = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (!noBtnRef.current || accepted) return;

    const rect = noBtnRef.current.getBoundingClientRect();
    const nearX = event.clientX > rect.left - 45 && event.clientX < rect.right + 45;
    const nearY = event.clientY > rect.top - 45 && event.clientY < rect.bottom + 45;

    if (nearX && nearY) {
      moveNoButton(event.clientX, event.clientY);
      setShowHint(true);
    }
  };

  return (
    <main className="romance-bg">
      {heartsBurst && (
        <div className="heart-layer" aria-hidden="true">
          {floatingHearts.map((heart) => (
            <span
              key={heart.id}
              className="burst-heart"
              style={{
                left: heart.left,
                animationDelay: heart.delay,
                animationDuration: heart.duration,
                fontSize: heart.size
              }}
            >
              {heart.emoji}
            </span>
          ))}
        </div>
      )}

      <section className="card">
        <h1>💘 Veronica Vásquez & Josué Rodríguez 💘</h1>
        <p className="subtitle">Mi reina hermosa, ¿aceptas una cenita romántica este 14 de Febrero? 🥹🌹✨</p>

        <div className="button-row">
          <button className="yes-btn" onClick={() => setAccepted(true)}>
            Claro mi amor te amo
          </button>

          <button
            ref={noBtnRef}
            className="no-btn"
            style={
              noBtnPos
                ? {
                    position: "fixed",
                    left: `${noBtnPos.x}px`,
                    top: `${noBtnPos.y}px`
                  }
                : undefined
            }
            onMouseMove={maybeDodge}
            onMouseEnter={maybeDodge}
            onClick={(event) => {
              event.preventDefault();
              moveNoButton(event.clientX, event.clientY);
            }}
          >
            no, estoy enojada
          </button>
        </div>

        {showHint && !accepted && <p className="hint">😅 Ese botón salió corriendo porque te ama demasiado.</p>}

        <div className={`answer ${accepted ? "show" : ""}`}>
          <p className="message">La mejor desición de tu vida. Te amo, Hoy tendremos cena romántica este 14 de Febrero.</p>

          <p className="gallery-title">Nuestros recuerdos bonitos, desde el inicio hasta hoy 📸💞</p>
          <div className="gallery-grid">
            {photoFrames.map((photo) => (
              <figure key={photo.src} className="photo-card">
                <Image src={photo.src} alt={photo.alt} width={420} height={420} className="photo" />
              </figure>
            ))}
          </div>
          <p className="footer-love">Te amo muchísimo, mi Vero hermosa 🫶😘</p>
        </div>
      </section>
    </main>
  );
}
