import { useEffect, useRef, useState } from 'react';

export default function useFadeIn(delay = 0, direction = 'up') {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const transforms = {
    up: 'translateY(36px)',
    down: 'translateY(-36px)',
    left: 'translateX(-36px)',
    right: 'translateX(36px)',
    scale: 'scale(0.88)',
    none: 'none',
  };

  const style = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : transforms[direction],
    transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
  };

  return { ref, style };
}
