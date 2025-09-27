import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      success: string;
      error: string;
      warning: string;
      background: {
        primary: string;
        secondary: string;
        tertiary: string;
        card: string;
        overlay: string;
      };
      text: {
        primary: string;
        secondary: string;
        tertiary: string;
        inverse: string;
      };
      border: {
        light: string;
        medium: string;
        dark: string;
      };
      shadow: {
        small: string;
        medium: string;
        large: string;
        xl: string;
      };
    };
    gradients: {
      primary: string;
      secondary: string;
      success: string;
      wellness: string;
      tech: string;
      science: string;
      history: string;
      sports: string;
      art: string;
      card: string;
      button: string;
      accent: string;
    };
    animations: {
      fast: string;
      medium: string;
      slow: string;
    };
  }
}