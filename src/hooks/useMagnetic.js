import { useSpring } from '@react-spring/web';
import { useRef, useEffect } from 'react';

export const useMagnetic = (intensity = 0.5) => {
  const ref = useRef(null);
  
  const [styles, api] = useSpring(() => ({
    x: 0,
    y: 0,
    config: { mass: 1, tension: 200, friction: 15 },
  }));

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;
      
      // Calculate pull based on distance, capped to a certain limit
      const maxDistance = 150;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      if (distance < maxDistance) {
        const pull = 1 - distance / maxDistance;
        api.start({
          x: distanceX * intensity * pull,
          y: distanceY * intensity * pull,
        });
      } else {
        api.start({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      api.start({ x: 0, y: 0 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [api, intensity]);

  return { ref, styles };
};
