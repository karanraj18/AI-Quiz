import styled, { createGlobalStyle, ThemeProvider as StyledThemeProvider } from 'styled-components';
import React, { ReactNode } from 'react';

export const lightTheme = {
  colors: {
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#f59e0b',
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    
    background: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
      card: '#ffffff',
      overlay: 'rgba(0, 0, 0, 0.1)'
    },
    
    text: {
      primary: '#1e293b',
      secondary: '#64748b',
      tertiary: '#94a3b8',
      inverse: '#ffffff'
    },
    
    border: {
      light: '#e2e8f0',
      medium: '#cbd5e1',
      dark: '#94a3b8'
    },
    
    shadow: {
      small: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      large: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
    }
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    wellness: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    tech: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    science: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    history: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    sports: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    art: 'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
    card: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
    button: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accent: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  
  animations: {
    fast: '0.15s ease-in-out',
    medium: '0.3s ease-in-out',
    slow: '0.5s ease-in-out'
  }
};

export const darkTheme = {
  colors: {
    primary: '#818cf8',
    secondary: '#a78bfa',
    accent: '#fbbf24',
    success: '#34d399',
    error: '#f87171',
    warning: '#fbbf24',
    
    background: {
      primary: '#0f172a',
      secondary: '#1e293b',
      tertiary: '#334155',
      card: '#1e293b',
      overlay: 'rgba(0, 0, 0, 0.3)'
    },
    
    text: {
      primary: '#f1f5f9',
      secondary: '#cbd5e1',
      tertiary: '#94a3b8',
      inverse: '#0f172a'
    },
    
    border: {
      light: '#334155',
      medium: '#475569',
      dark: '#64748b'
    },
    
    shadow: {
      small: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
      medium: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
      large: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)'
    }
  },
  
  gradients: {
    primary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    secondary: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    success: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    wellness: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    tech: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    science: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    history: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    sports: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    art: 'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
    card: 'linear-gradient(145deg, #1e293b 0%, #334155 100%)',
    button: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accent: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  
  animations: {
    fast: '0.15s ease-in-out',
    medium: '0.3s ease-in-out',
    slow: '0.5s ease-in-out'
  }
};

export type Theme = typeof lightTheme;

export const GlobalStyles = createGlobalStyle<{ theme: Theme }>`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${props => props.theme.colors.background.primary};
    color: ${props => props.theme.colors.text.primary};
    transition: background-color ${props => props.theme.animations.medium},
                color ${props => props.theme.animations.medium};
    line-height: 1.6;
  }

  #root {
    min-height: 100vh;
  }

  button {
    font-family: inherit;
  }

  *:focus {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }

  /* Scrollbar Styles */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${props => props.theme.colors.background.secondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${props => props.theme.colors.border.medium};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${props => props.theme.colors.border.dark};
  }

  /* Animations */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideIn {
    from {
      transform: translateX(-20px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
      transform: translate3d(0,0,0);
    }
    40%, 43% {
      transform: translate3d(0, -30px, 0);
    }
    70% {
      transform: translate3d(0, -15px, 0);
    }
    90% {
      transform: translate3d(0, -4px, 0);
    }
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes pulse {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.05);
      opacity: 0.8;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  .fade-in {
    animation: fadeIn 0.6s ease-out forwards;
  }

  .slide-in {
    animation: slideIn 0.4s ease-out forwards;
  }

  .bounce {
    animation: bounce 1s ease-in-out;
  }

  .spin {
    animation: spin 1s linear infinite;
  }

  .pulse {
    animation: pulse 2s ease-in-out infinite;
  }
`;

// Styled Components
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  
  @media (max-width: 768px) {
    padding: 0 16px;
  }
`;

export const Card = styled.div<{ gradient?: boolean; hover?: boolean }>`
  background: ${props => props.gradient ? props.theme.gradients.card : props.theme.colors.background.card};
  border-radius: 16px;
  padding: 24px;
  box-shadow: ${props => props.theme.colors.shadow.medium};
  border: 1px solid ${props => props.theme.colors.border.light};
  transition: all ${props => props.theme.animations.medium};
  
  ${props => props.hover && `
    &:hover {
      transform: translateY(-4px);
      box-shadow: ${props.theme.colors.shadow.xl};
    }
  `}
`;

export const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; size?: 'small' | 'medium' | 'large' }>`
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${props => props.theme.animations.medium};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-decoration: none;
  
  ${props => {
    const size = props.size || 'medium';
    const sizes = {
      small: { padding: '8px 16px', fontSize: '14px' },
      medium: { padding: '12px 24px', fontSize: '16px' },
      large: { padding: '16px 32px', fontSize: '18px' }
    };
    return `
      padding: ${sizes[size].padding};
      font-size: ${sizes[size].fontSize};
    `;
  }}
  
  ${props => {
    const variant = props.variant || 'primary';
    switch (variant) {
      case 'primary':
        return `
          background: ${props.theme.gradients.button};
          color: ${props.theme.colors.text.inverse};
          
          &:hover {
            transform: translateY(-2px);
            box-shadow: ${props.theme.colors.shadow.large};
          }
          
          &:active {
            transform: translateY(0);
          }
        `;
      case 'secondary':
        return `
          background: ${props.theme.colors.background.tertiary};
          color: ${props.theme.colors.text.primary};
          
          &:hover {
            background: ${props.theme.colors.border.medium};
          }
        `;
      case 'outline':
        return `
          background: transparent;
          border: 2px solid ${props.theme.colors.primary};
          color: ${props.theme.colors.primary};
          
          &:hover {
            background: ${props.theme.colors.primary};
            color: ${props.theme.colors.text.inverse};
          }
        `;
      case 'ghost':
        return `
          background: transparent;
          color: ${props.theme.colors.text.secondary};
          
          &:hover {
            background: ${props.theme.colors.background.tertiary};
            color: ${props.theme.colors.text.primary};
          }
        `;
      default:
        return '';
    }
  }}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid ${props => props.theme.colors.border.light};
  border-radius: 8px;
  background: ${props => props.theme.colors.background.card};
  color: ${props => props.theme.colors.text.primary};
  font-size: 16px;
  transition: all ${props => props.theme.animations.fast};
  
  &:focus {
    border-color: ${props => props.theme.colors.primary};
    outline: none;
  }
  
  &::placeholder {
    color: ${props => props.theme.colors.text.tertiary};
  }
`;

export const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid ${props => props.theme.colors.border.light};
  border-top: 4px solid ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

export const ProgressBar = styled.div<{ progress: number }>`
  width: 100%;
  height: 8px;
  background: ${props => props.theme.colors.background.tertiary};
  border-radius: 4px;
  overflow: hidden;
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    height: 100%;
    width: ${props => props.progress}%;
    background: ${props => props.theme.gradients.primary};
    transition: width ${props => props.theme.animations.medium};
    border-radius: 4px;
  }
`;

interface ThemeProviderProps {
  children: ReactNode;
  theme: Theme;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children, theme }) => {
  return (
    <StyledThemeProvider theme={theme}>
      <GlobalStyles theme={theme} />
      {children}
    </StyledThemeProvider>
  );
};