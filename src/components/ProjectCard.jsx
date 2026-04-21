import React, { useState } from 'react';
import styled from 'styled-components';
import { animated, useSpring, config } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { useMagnetic } from '../hooks/useMagnetic';

const CardContainer = styled(animated.div)`
  ${({ theme }) => theme.glassmorphism}
  border-radius: 20px;
  padding: 2rem;
  cursor: grab;
  position: relative;
  touch-action: none; // Prevent scroll while dragging
  transform-style: preserve-3d;
  will-change: transform;

  &:active {
    cursor: grabbing;
  }
`;

const Title = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Description = styled.p`
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.span`
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  background: rgba(56, 189, 248, 0.1);
  color: ${({ theme }) => theme.colors.accent};
  border: 1px solid rgba(56, 189, 248, 0.2);
`;

const ProjectCard = React.memo(({ project }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref: magneticRef, styles: magneticStyles } = useMagnetic(0.2);

  // Elastic drag constraint using use-gesture
  const [{ x, y, scale }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    scale: 1,
    config: { tension: 350, friction: 20 },
  }));

  const bind = useDrag(({ down, movement: [mx, my] }) => {
    api.start({
      x: down ? mx : 0,
      y: down ? my : 0,
      scale: down ? 1.05 : 1,
      immediate: down,
    });
  });

  // Click to expand transition
  const expandStyles = useSpring({
    height: isExpanded ? 350 : 250,
    config: config.wobbly,
  });

  return (
    <animated.div style={{ ...magneticStyles, perspective: 1000 }} ref={magneticRef}>
      <CardContainer
        {...bind()}
        style={{ x, y, scale, ...expandStyles }}
        onClick={(e) => {
          // Don't expand if dragging
          if (x.get() === 0 && y.get() === 0) {
            setIsExpanded(!isExpanded);
          }
        }}
      >
        <Title>{project.title}</Title>
        <Description>{project.description}</Description>
        <Tags>
          {project.tags.map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Tags>
      </CardContainer>
    </animated.div>
  );
});

export default ProjectCard;
