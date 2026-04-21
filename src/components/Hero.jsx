import React from 'react';
import styled from 'styled-components';
import { animated } from '@react-spring/web';
import { usePhysics } from '../hooks/usePhysics';

const HeroSection = styled.section`
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
`;

const Title = styled(animated.h1)`
  font-size: 4rem;
  font-weight: 800;
  letter-spacing: -1.5px;
  margin-bottom: 1rem;
  
  span {
    background: linear-gradient(135deg, ${({ theme }) => theme.colors.text} 0%, ${({ theme }) => theme.colors.accent} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Subtitle = styled(animated.p)`
  font-size: 1.25rem;
  color: ${({ theme }) => theme.colors.secondary};
  max-width: 600px;
  line-height: 1.6;
`;

const Hero = () => {
  const { styles: titleStyles } = usePhysics({ tension: 120, friction: 14 });
  const { styles: subStyles } = usePhysics({ tension: 120, friction: 14, delay: 200 });

  return (
    <HeroSection id="about">
      <Title style={titleStyles}>
        Rishant <span>Das</span>
      </Title>
      <Subtitle style={subStyles}>
        I build high-performance web applications with frame-rate independent physics and modern glassmorphism aesthetics.
      </Subtitle>
    </HeroSection>
  );
};

export default Hero;
