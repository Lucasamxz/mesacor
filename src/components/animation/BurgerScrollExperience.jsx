import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './burger-scroll.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const PIECES = [
  {
    id: 'bottom',
    src: '/images/burger/pao-baixo.png',
    width: '94%',
    from: { x: 0, y: 150, rotation: 0 },
    to: { x: 0, y: 150, rotation: 0 },
    position: 0,
  },
  {
    id: 'lettuce',
    src: '/images/burger/alface.png',
    width: '100%',
    from: { x: -32, y: 5, rotation: -7 },
    to: { x: 0, y: 105, rotation: 0 },
    position: 0.02,
  },
  {
    id: 'tomato',
    src: '/images/burger/tomate.png',
    width: '92%',
    from: { x: 38, y: -70, rotation: 8 },
    to: { x: 0, y: 62, rotation: 0 },
    position: 0.15,
  },
  {
    id: 'onion',
    src: '/images/burger/cebola.png',
    width: '90%',
    from: { x: -42, y: -135, rotation: -8 },
    to: { x: 0, y: 20, rotation: 0 },
    position: 0.28,
  },
  {
    id: 'patty',
    src: '/images/burger/carne.png',
    width: '96%',
    from: { x: 34, y: -198, rotation: 6 },
    to: { x: 0, y: -28, rotation: 0 },
    position: 0.41,
  },
  {
    id: 'cheese',
    src: '/images/burger/queijo.png',
    width: '93%',
    from: { x: -28, y: -252, rotation: -7 },
    to: { x: 0, y: -73, rotation: 0 },
    position: 0.54,
  },
  {
    id: 'top',
    src: '/images/burger/pao-cima.png',
    width: '98%',
    from: { x: 24, y: -315, rotation: 5 },
    to: { x: 0, y: -142, rotation: 0 },
    position: 0.67,
  },
];

function applyPosition(node, values, factor) {
  gsap.set(node, {
    xPercent: -50,
    yPercent: -50,
    x: values.x * factor,
    y: values.y * factor,
    rotation: values.rotation,
    autoAlpha: 1,
    force3D: true,
  });
}

export function BurgerScrollExperience({ children }) {
  const rootRef = useRef(null);
  const pieceRefs = useRef({});

  useGSAP(
    () => {
      const root = rootRef.current;
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: '(min-width: 768px)',
          mobile: '(max-width: 767px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { mobile, reduceMotion } = context.conditions;
          const factor = mobile ? 0.7 : 1;

          PIECES.forEach((piece) => {
            const node = pieceRefs.current[piece.id];
            applyPosition(node, reduceMotion ? piece.to : piece.from, factor);
          });

          if (reduceMotion) {
            return undefined;
          }

          const timeline = gsap.timeline({
            defaults: {
              duration: 0.24,
              ease: 'none',
              overwrite: 'auto',
            },
            scrollTrigger: {
              id: 'mesa-cor-burger',
              trigger: root,
              start: 'top top',
              end: () => `+=${Math.max(window.innerHeight * 1.9, 1400)}`,
              scrub: 0.65,
              invalidateOnRefresh: true,
              fastScrollEnd: false,
            },
          });

          PIECES.forEach((piece) => {
            if (piece.id === 'bottom') {
              return;
            }

            timeline.to(
              pieceRefs.current[piece.id],
              {
                x: piece.to.x * factor,
                y: piece.to.y * factor,
                rotation: piece.to.rotation,
              },
              piece.position
            );
          });

          return () => timeline.kill();
        }
      );

      const refresh = () => ScrollTrigger.refresh(true);
      const images = Array.from(
        root.querySelectorAll('.burger-piece')
      );

      images.forEach((image) => {
        if (!image.complete) {
          image.addEventListener('load', refresh, { once: true });
        }
      });

      return () => {
        images.forEach((image) => {
          image.removeEventListener('load', refresh);
        });
        media.revert();
      };
    },
    { scope: rootRef }
  );

  function reportMissingImage(event) {
    if (import.meta.env.DEV) {
      console.error(
        `[Mesa Cor] Imagem não encontrada: ${event.currentTarget.src}`
      );
    }
  }

  return (
    <section ref={rootRef} className="burger-experience">
      <div className="burger-visual" aria-hidden="true">
        <div className="burger-glow" />
        <div className="burger-stage">
          {PIECES.map((piece) => (
            <img
              key={piece.id}
              ref={(node) => {
                pieceRefs.current[piece.id] = node;
              }}
              className={`burger-piece burger-piece-${piece.id}`}
              src={piece.src}
              alt=""
              draggable="false"
              onError={reportMissingImage}
              style={{ '--burger-piece-width': piece.width }}
            />
          ))}
        </div>
        <div className="burger-floor-shadow" />
      </div>

      <div className="burger-content">{children}</div>
    </section>
  );
}
