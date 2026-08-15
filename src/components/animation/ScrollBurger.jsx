import { useEffect, useState } from 'react';

const BURGER_LAYERS = [
  {
    id: 'pao-baixo',
    src: '/images/burger/pao-baixo.png',
    startY: 145,
    finalY: 145,
    startX: 0,
    rotation: 0,
    start: 0,
    end: 0,
    width: 92,
  },
  {
    id: 'alface',
    src: '/images/burger/alface.png',
    startY: 20,
    finalY: 98,
    startX: -35,
    rotation: -7,
    start: 0.02,
    end: 0.16,
    width: 98,
  },
  {
    id: 'tomate',
    src: '/images/burger/tomate.png',
    startY: -55,
    finalY: 58,
    startX: 40,
    rotation: 8,
    start: 0.08,
    end: 0.22,
    width: 91,
  },
  {
    id: 'cebola',
    src: '/images/burger/cebola.png',
    startY: -125,
    finalY: 18,
    startX: -45,
    rotation: -9,
    start: 0.14,
    end: 0.28,
    width: 89,
  },
  {
    id: 'carne',
    src: '/images/burger/carne.png',
    startY: -195,
    finalY: -25,
    startX: 35,
    rotation: 6,
    start: 0.2,
    end: 0.34,
    width: 94,
  },
  {
    id: 'queijo',
    src: '/images/burger/queijo.png',
    startY: -255,
    finalY: -68,
    startX: -30,
    rotation: -7,
    start: 0.26,
    end: 0.4,
    width: 92,
  },
  {
    id: 'pao-cima',
    src: '/images/burger/pao-cima.png',
    startY: -330,
    finalY: -132,
    startX: 25,
    rotation: 5,
    start: 0.32,
    end: 0.48,
    width: 96,
  },
];

function clamp(value, minimum = 0, maximum = 1) {
  return Math.min(Math.max(value, minimum), maximum);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

export function ScrollBurger() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let animationFrame;

    function updateProgress() {
      window.cancelAnimationFrame(animationFrame);

      animationFrame = window.requestAnimationFrame(() => {
        const experience = document.querySelector(
          '[data-burger-experience]'
        );

        if (!experience) {
          return;
        }

        const rect = experience.getBoundingClientRect();
        const scrollDistance = Math.max(
          experience.offsetHeight - window.innerHeight,
          1
        );

        const progress = clamp(-rect.top / scrollDistance);

        setScrollProgress(progress);
      });
    }

    updateProgress();

    window.addEventListener('scroll', updateProgress, {
      passive: true,
    });

    window.addEventListener('resize', updateProgress);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const burgerMovement = scrollProgress * 55;
  const burgerScale = 1 - scrollProgress * 0.06;

  const endingFade =
    scrollProgress > 0.88
      ? 1 - clamp((scrollProgress - 0.88) / 0.12) * 0.7
      : 1;

  return (
    <div
      aria-hidden="true"
     className="pointer-events-none absolute inset-0 z-20"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(245,158,11,0.16),transparent_45%)]" />

        <div className="absolute left-1/2 lg:left-[72%] top-1/2 w-[90vw] max-w-[760px] h-[420px] sm:h-[520px] -translate-x-1/2 -translate-y-1/2 opacity-80 lg:opacity-100">
  <div
    className="relative w-full h-full will-change-transform"
    style={{
      opacity: endingFade,
      transform: `translate3d(0, ${burgerMovement}px, 0) scale(${burgerScale})`,
    }}
  >
            {BURGER_LAYERS.map((layer) => {
              const layerProgress =
                layer.end === layer.start
                  ? 1
                  : clamp(
                      (scrollProgress - layer.start) /
                        (layer.end - layer.start)
                    );

              const easedProgress =
                easeOutCubic(layerProgress);

              const positionX =
                layer.startX * (1 - easedProgress);

              const positionY =
                layer.startY +
                (layer.finalY - layer.startY) *
                  easedProgress;

              const rotation =
                layer.rotation * (1 - easedProgress);

              return (
                <img
                  key={layer.id}
                  src={layer.src}
                  alt=""
                  draggable="false"
                  className="absolute left-1/2 top-1/2 h-auto max-w-none select-none will-change-transform"
                  style={{
                    width: `${layer.width}%`,
                    transform: `
                      translate(-50%, -50%)
                      translate3d(
                        ${positionX}px,
                        ${positionY}px,
                        0
                      )
                      rotate(${rotation}deg)
                    `,
                    filter:
                      'drop-shadow(0 20px 24px rgba(0, 0, 0, 0.55))',
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}