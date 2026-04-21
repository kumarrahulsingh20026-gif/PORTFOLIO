import React from 'react';
import styled from 'styled-components';
import ProjectCard from './ProjectCard';

const GridSection = styled.section`
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  padding: 1rem;
`;

const projects = [
  {
    id: 1,
    title: 'Orbital Analytics',
    description: 'A dashboard for tracking satellite telemetry data in real-time using WebSockets and React-Spring.',
    tags: ['React', 'WebSockets', 'Three.js'],
  },
  {
    id: 2,
    title: 'Nebula E-Commerce',
    description: 'High-performance storefront with glassmorphism UI and magnetic interactions.',
    tags: ['Next.js', 'Styled-Components', 'Stripe'],
  },
  {
    id: 3,
    title: 'Quantum Ledger',
    description: 'A decentralized application interface with elastic drag-and-drop constraints.',
    tags: ['Web3', 'React-UseGesture', 'Framer'],
  }
];

const GravityGrid = () => {
  return (
    <GridSection id="projects">
      <Title>Featured Projects</Title>
      <Grid>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Grid>
    </GridSection>
  );
};

export default GravityGrid;
