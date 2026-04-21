import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  padding: 1rem 2rem;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  ${({ theme }) => theme.glassmorphism}
  border-left: none;
  border-right: none;
  border-top: none;
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.5px;
  
  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;

  a {
    font-size: 0.9rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.secondary};
    transition: color 0.3s ease;

    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <Logo>Anti<span>G</span></Logo>
      <Nav>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;
