import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Brain, Sparkles, Zap } from 'lucide-react';
import { Container } from '../components/ThemeProvider';
import { useAppContext } from '../context/AppContext';
import { AIService } from '../services/aiService';

const pulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const LoadingContainer = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.theme.colors.background.primary};
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(ellipse at center, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const LoadingCard = styled.div`
  background: ${props => props.theme.colors.background.card};
  border-radius: 24px;
  padding: 60px 40px;
  text-align: center;
  box-shadow: ${props => props.theme.colors.shadow.xl};
  border: 1px solid ${props => props.theme.colors.border.light};
  position: relative;
  z-index: 2;
  max-width: 500px;
  width: 100%;
  margin: 0 20px;
`;

const LoadingIcon = styled.div`
  width: 100px;
  height: 100px;
  background: ${props => props.theme.gradients.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30px;
  animation: ${float} 3s ease-in-out infinite;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    background: ${props => props.theme.gradients.accent};
    border-radius: 50%;
    z-index: -1;
    animation: ${rotate} 8s linear infinite;
  }
`;

const LoadingTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 16px;
`;

const LoadingMessage = styled.p`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.text.secondary};
  margin-bottom: 40px;
  line-height: 1.6;
`;

const ProgressContainer = styled.div`
  margin-bottom: 30px;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: ${props => props.theme.colors.background.tertiary};
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 12px;
`;

const ProgressFill = styled.div<{ progress: number }>`
  height: 100%;
  background: ${props => props.theme.gradients.primary};
  border-radius: 3px;
  transition: width 0.3s ease;
  width: ${props => props.progress}%;
`;

const ProgressText = styled.span`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text.tertiary};
`;

const LoadingSteps = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 30px;
  padding: 0 20px;
`;

const LoadingStep = styled.div<{ active: boolean; completed: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: ${props => props.active || props.completed ? 1 : 0.4};
  transition: all ${props => props.theme.animations.medium};
`;

const StepIcon = styled.div<{ active: boolean; completed: boolean }>`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => 
    props.completed 
      ? props.theme.colors.success 
      : props.active 
        ? props.theme.gradients.primary 
        : props.theme.colors.background.tertiary
  };
  color: ${props => props.active || props.completed ? 'white' : props.theme.colors.text.tertiary};
  animation: ${props => props.active ? pulse : 'none'} 2s ease-in-out infinite;
`;

const StepLabel = styled.span`
  font-size: 0.75rem;
  color: ${props => props.theme.colors.text.secondary};
  text-align: center;
`;

const loadingSteps = [
  { icon: Brain, label: 'Connecting to AI', delay: 0 },
  { icon: Sparkles, label: 'Generating Questions', delay: 2000 },
  { icon: Zap, label: 'Finalizing Quiz', delay: 4000 }
];

export const LoadingScreen: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState('Preparing your personalized quiz...');

  useEffect(() => {
    let mounted = true;
    let timeoutId: NodeJS.Timeout;
    
    const generateQuiz = async () => {
      if (!state.selectedTopic) {
        console.log('No selected topic found');
        return;
      }

      console.log('Starting quiz generation for topic:', state.selectedTopic.name);

      // Set a timeout to prevent infinite loading
      timeoutId = setTimeout(() => {
        if (mounted) {
          console.error('Quiz generation timeout after 30 seconds');
          dispatch({ type: 'SET_ERROR', error: 'Quiz generation timed out. Please try again.' });
        }
      }, 30000); // 30 seconds timeout

      try {
        // Step 1: Connect to AI
        console.log('Step 1: Connecting to AI service...');
        setLoadingMessage('Connecting to AI service...');
        setProgress(10);
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        if (!mounted) return;
        
        setCurrentStep(1);
        setProgress(30);
        
        // Step 2: Generate Quiz
        console.log('Step 2: Generating quiz questions...');
        setLoadingMessage(`Creating ${state.selectedTopic.name} questions...`);
        
        console.log('Calling AIService.generateQuiz with:', {
          topic: state.selectedTopic.name,
          difficulty: state.selectedTopic.difficulty
        });
        
        const quiz = await AIService.generateQuiz(
          state.selectedTopic.name,
          state.selectedTopic.difficulty
        );
        
        console.log('Quiz generated successfully:', quiz);
        
        // Check if it's a fallback quiz
        if (quiz.id.startsWith('fallback_')) {
          setLoadingMessage('Using curated questions for your quiz...');
        }
        
        if (!mounted) return;
        
        setProgress(70);
        setCurrentStep(2);
        
        // Step 3: Finalize
        console.log('Step 3: Finalizing quiz...');
        setLoadingMessage('Finalizing your quiz experience...');
        await new Promise(resolve => setTimeout(resolve, 800));
        
        if (!mounted) return;
        
        setProgress(100);
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (!mounted) return;
        
        console.log('Dispatching SET_QUIZ action');
        clearTimeout(timeoutId);
        dispatch({ type: 'SET_QUIZ', quiz });
        
      } catch (error) {
        console.error('Error generating quiz:', error);
        console.error('Error details:', {
          message: error instanceof Error ? error.message : 'Unknown error',
          stack: error instanceof Error ? error.stack : 'No stack trace'
        });
        
        if (!mounted) return;
        
        clearTimeout(timeoutId);
        const errorMessage = error instanceof Error ? error.message : 'Failed to generate quiz. Please try again.';
        dispatch({ type: 'SET_ERROR', error: errorMessage });
      }
    };

    generateQuiz();
    
    return () => {
      mounted = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [state.selectedTopic, dispatch]);

  // Update progress smoothly
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const target = currentStep === 0 ? 30 : currentStep === 1 ? 70 : 100;
        if (prev < target) {
          return Math.min(prev + 1, target);
        }
        return prev;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [currentStep]);

  return (
    <LoadingContainer className="fade-in">
      <Container>
        <LoadingCard>
          <LoadingIcon>
            <Brain size={48} color="white" />
          </LoadingIcon>
          
          <LoadingTitle>Creating Your Quiz</LoadingTitle>
          <LoadingMessage>{loadingMessage}</LoadingMessage>
          
          <ProgressContainer>
            <ProgressBar>
              <ProgressFill progress={progress} />
            </ProgressBar>
            <ProgressText>{Math.round(progress)}% Complete</ProgressText>
          </ProgressContainer>
          
          <LoadingSteps>
            {loadingSteps.map((step, index) => {
              const StepIconComponent = step.icon;
              return (
                <LoadingStep
                  key={index}
                  active={currentStep === index}
                  completed={currentStep > index}
                >
                  <StepIcon
                    active={currentStep === index}
                    completed={currentStep > index}
                  >
                    <StepIconComponent size={20} />
                  </StepIcon>
                  <StepLabel>{step.label}</StepLabel>
                </LoadingStep>
              );
            })}
          </LoadingSteps>
        </LoadingCard>
      </Container>
    </LoadingContainer>
  );
};