import React from 'react';
import { ThemeProvider, lightTheme, darkTheme } from './components/ThemeProvider';
import { ThemeContextProvider, useTheme } from './hooks/useTheme';
import { AppProvider, useAppContext } from './context/AppContext';
import { ThemeToggle } from './components/ThemeToggle';
import { TopicSelection } from './screens/TopicSelection';
import { LoadingScreen } from './screens/LoadingScreen';
import { QuizScreen } from './screens/QuizScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import ErrorBoundary from './components/ErrorBoundary';

const AppContent: React.FC = () => {
  const { theme } = useTheme();
  const { state } = useAppContext();
  
  const currentTheme = theme === 'light' ? lightTheme : darkTheme;

  const renderCurrentScreen = () => {
    switch (state.currentScreen) {
      case 'topic-selection':
        return <TopicSelection />;
      case 'loading':
        return <LoadingScreen />;
      case 'quiz':
        return <QuizScreen />;
      case 'results':
        return <ResultsScreen />;
      default:
        return <TopicSelection />;
    }
  };

  return (
    <ThemeProvider theme={currentTheme}>
      <ThemeToggle />
      {renderCurrentScreen()}
    </ThemeProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ThemeContextProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </ThemeContextProvider>
    </ErrorBoundary>
  );
}

export default App;
