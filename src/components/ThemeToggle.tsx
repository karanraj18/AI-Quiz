import React from 'react';
import styled from 'styled-components';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const ThemeToggleButton = styled.button`
  position: fixed;
  top: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: ${props => props.theme.colors.background.card};
  color: ${props => props.theme.colors.text.primary};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: ${props => props.theme.colors.shadow.large};
  transition: all ${props => props.theme.animations.medium};
  z-index: 1000;
  border: 1px solid ${props => props.theme.colors.border.light};
  
  &:hover {
    transform: scale(1.1);
    box-shadow: ${props => props.theme.colors.shadow.xl};
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media (max-width: 768px) {
    width: 48px;
    height: 48px;
    top: 20px;
    right: 20px;
  }
`;

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <ThemeToggleButton onClick={toggleTheme} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
      {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
    </ThemeToggleButton>
  );
};