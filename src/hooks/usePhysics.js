import { useSpring, config } from '@react-spring/web';

export const usePhysics = (customConfig = {}) => {
  // Use a custom spring configuration inspired by physics (f = -kx - cv)
  // We use ease-out-back style or specific stiffness/damping
  const physicsConfig = {
    mass: 1,
    tension: 170, // Stiffness (k)
    friction: 14, // Damping (c)
    ...customConfig
  };

  const [styles, api] = useSpring(() => ({
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0 },
    config: physicsConfig,
  }));

  return { styles, api };
};

export const useConstraint = () => {
  // Elastic invisible constraint for dragging
  const [props, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    config: { mass: 1, tension: 350, friction: 20 },
  }));

  return { props, api };
};
