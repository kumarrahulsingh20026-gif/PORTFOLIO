import React from 'react';
import styled from 'styled-components';
import Header from './components/Header';
import Hero from './components/Hero';
import SkillsCloud from './components/SkillsCloud';
import GravityGrid from './components/GravityGrid';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
`;

const BackgroundGradient = styled.div`
  position: fixed;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.05) 0%, transparent 50%);
  pointer-events: none;
  z-index: -1;
`;

function App() {
  return (
    <AppContainer>
      <BackgroundGradient />
      <Header />
      <main>
        <Hero />
        <SkillsCloud />
        <GravityGrid />
      </main>
    </AppContainer>
  );
}

export default App;
