import React, { useRef } from 'react';
import styled from 'styled-components';
import { animated, useSpring } from '@react-spring/web';
import { Code2, Database, Layout, Server, Smartphone, Terminal, Cpu, Globe } from 'lucide-react';

const SkillsSection = styled.section`
  padding: 4rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: ${({ theme }) => theme.colors.text};
`;

const CloudContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 800px;
  height: 400px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Bubble = styled(animated.div)`
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  ${({ theme }) => theme.glassmorphism}
  color: ${({ theme }) => theme.colors.accent};
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
  transition: box-shadow 0.3s ease, border-color 0.3s ease;

  &:hover {
    box-shadow: 0 0 20px ${({ theme }) => theme.colors.surfaceGlow};
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const skills = [
  { id: 1, icon: Code2, x: 0, y: -120, label: 'React' },
  { id: 2, icon: Database, x: 100, y: -60, label: 'SQL' },
  { id: 3, icon: Layout, x: 120, y: 50, label: 'CSS' },
  { id: 4, icon: Server, x: 40, y: 130, label: 'Node' },
  { id: 5, icon: Smartphone, x: -70, y: 110, label: 'Mobile' },
  { id: 6, icon: Terminal, x: -130, y: 20, label: 'Bash' },
  { id: 7, icon: Cpu, x: -90, y: -80, label: 'System' },
  { id: 8, icon: Globe, x: 0, y: 0, label: 'Web' },
];

const SkillBubble = React.memo(({ skill, containerRef }) => {
  const [{ x, y }, api] = useSpring(() => ({
    x: skill.x,
    y: skill.y,
    config: { mass: 2, tension: 100, friction: 10 },
  }));

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2 + skill.x;
    const centerY = rect.top + rect.height / 2 + skill.y;
    
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < 150) {
      // Push away from cursor
      const push = (150 - distance) / 150;
      api.start({
        x: skill.x - dx * push * 0.5,
        y: skill.y - dy * push * 0.5,
      });
    } else {
      // Return to original position
      api.start({ x: skill.x, y: skill.y });
    }
  };

  React.useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const Icon = skill.icon;

  return (
    <Bubble style={{ x, y }} title={skill.label}>
      <Icon size={32} />
    </Bubble>
  );
});

const SkillsCloud = () => {
  const containerRef = useRef(null);

  return (
    <SkillsSection id="skills">
      <Title>Technical Arsenal</Title>
      <CloudContainer ref={containerRef}>
        {skills.map((skill) => (
          <SkillBubble key={skill.id} skill={skill} containerRef={containerRef} />
        ))}
      </CloudContainer>
    </SkillsSection>
  );
};

export default SkillsCloud;
