import React, { useEffect, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Trophy, Star, RotateCcw, Home, Share, TrendingUp, Award, BookOpen } from 'lucide-react';
import { Container, Button, Card } from '../components/ThemeProvider';
import { useAppContext } from '../context/AppContext';
import { AIService } from '../services/aiService';

const celebrationAnimation = keyframes`
  0% { transform: scale(0) rotate(0deg); opacity: 0; }
  50% { transform: scale(1.2) rotate(180deg); opacity: 1; }
  100% { transform: scale(1) rotate(360deg); opacity: 1; }
`;

const floatUp = keyframes`
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const ResultsContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background.primary};
  padding: 40px 0;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(ellipse at top, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
    pointer-events: none;
  }
`;

const ResultsCard = styled(Card)`
  max-width: 800px;
  margin: 0 auto;
  padding: 50px 40px;
  text-align: center;
  position: relative;
  z-index: 2;
  
  @media (max-width: 768px) {
    margin: 0 16px;
    padding: 32px 20px;
  }
`;

const ScoreSection = styled.div`
  margin-bottom: 40px;
`;

const TrophyIcon = styled.div<{ scorePercentage: number }>`
  width: 120px;
  height: 120px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: ${celebrationAnimation} 0.8s ease-out;
  background: ${props => {
    if (props.scorePercentage >= 80) return props.theme.gradients.success;
    if (props.scorePercentage >= 60) return props.theme.gradients.primary;
    return props.theme.gradients.accent;
  }};
  box-shadow: ${props => props.theme.colors.shadow.xl};
`;

const ScoreDisplay = styled.div`
  margin-bottom: 16px;
`;

const ScoreNumber = styled.h1<{ scorePercentage: number }>`
  font-size: 4rem;
  font-weight: 800;
  margin: 0;
  background: ${props => {
    if (props.scorePercentage >= 80) return props.theme.gradients.success;
    if (props.scorePercentage >= 60) return props.theme.gradients.primary;
    return props.theme.gradients.accent;
  }};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${floatUp} 0.6s ease-out 0.2s both;
  
  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const ScoreLabel = styled.p`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.text.secondary};
  margin: 0;
  animation: ${floatUp} 0.6s ease-out 0.4s both;
`;

const PerformanceMessage = styled.h2<{ scorePercentage: number }>`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 12px;
  color: ${props => {
    if (props.scorePercentage >= 80) return props.theme.colors.success;
    if (props.scorePercentage >= 60) return props.theme.colors.primary;
    return props.theme.colors.accent;
  }};
  animation: ${floatUp} 0.6s ease-out 0.6s both;
  
  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin: 40px 0;
`;

const StatCard = styled.div`
  background: ${props => props.theme.colors.background.secondary};
  padding: 20px;
  border-radius: 16px;
  border: 1px solid ${props => props.theme.colors.border.light};
  animation: ${floatUp} 0.6s ease-out calc(0.8s + var(--delay)) both;
`;

const StatIcon = styled.div<{ color: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.color}20;
  color: ${props => props.color};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 4px;
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text.secondary};
`;

const FeedbackSection = styled.div`
  margin: 40px 0;
  text-align: left;
  animation: ${floatUp} 0.6s ease-out 1.4s both;
`;

const FeedbackCard = styled.div`
  background: ${props => props.theme.gradients.card};
  border-radius: 16px;
  padding: 30px;
  border: 1px solid ${props => props.theme.colors.border.light};
  margin-bottom: 24px;
`;

const FeedbackTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FeedbackText = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.text.primary};
  line-height: 1.6;
  margin: 0;
`;

const RecommendationsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const RecommendationItem = styled.li`
  padding: 12px 0;
  border-bottom: 1px solid ${props => props.theme.colors.border.light};
  color: ${props => props.theme.colors.text.primary};
  display: flex;
  align-items: flex-start;
  gap: 12px;
  
  &:last-child {
    border-bottom: none;
  }
`;

const RecommendationIcon = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
  flex-shrink: 0;
  margin-top: 2px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 40px;
  animation: ${floatUp} 0.6s ease-out 1.6s both;
  
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

const LoadingFeedback = styled.div`
  text-align: center;
  padding: 40px;
  color: ${props => props.theme.colors.text.secondary};
`;

export const ResultsScreen: React.FC = () => {
  const { state, resetQuiz, resetApp } = useAppContext();
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(false);
  const [feedback, setFeedback] = useState(state.aiFeedback);

  const result = state.quizResult;
  const topic = state.selectedTopic;

  useEffect(() => {
    const generateFeedback = async () => {
      if (!result || !topic || state.aiFeedback) return;

      setIsGeneratingFeedback(true);
      try {
        const aiFeedback = await AIService.generateFeedback(
          result.score,
          result.totalQuestions,
          topic.name
        );
        setFeedback(aiFeedback);
      } catch (error) {
        console.error('Error generating feedback:', error);
      } finally {
        setIsGeneratingFeedback(false);
      }
    };

    generateFeedback();
  }, [result, topic, state.aiFeedback]);

  if (!result || !topic) {
    return <div>Loading results...</div>;
  }

  const scorePercentage = Math.round((result.score / result.totalQuestions) * 100);
  
  const getPerformanceMessage = (percentage: number) => {
    if (percentage >= 90) return "Outstanding Performance! 🏆";
    if (percentage >= 80) return "Excellent Work! 🌟";
    if (percentage >= 70) return "Great Job! 👏";
    if (percentage >= 60) return "Good Effort! 👍";
    if (percentage >= 50) return "Nice Try! 💪";
    return "Keep Learning! 📚";
  };

  const stats = [
    {
      icon: Trophy,
      value: `${result.score}/${result.totalQuestions}`,
      label: 'Correct Answers',
      color: '#10b981'
    },
    {
      icon: TrendingUp,
      value: `${scorePercentage}%`,
      label: 'Accuracy',
      color: '#6366f1'
    },
    {
      icon: Award,
      value: topic.difficulty,
      label: 'Difficulty',
      color: '#f59e0b'
    },
    {
      icon: BookOpen,
      value: topic.name.split(' ')[0],
      label: 'Topic',
      color: '#8b5cf6'
    }
  ];

  return (
    <ResultsContainer className="fade-in">
      <Container>
        <ResultsCard>
          <ScoreSection>
            <TrophyIcon scorePercentage={scorePercentage}>
              <Trophy size={60} color="white" />
            </TrophyIcon>
            
            <ScoreDisplay>
              <ScoreNumber scorePercentage={scorePercentage}>
                {scorePercentage}%
              </ScoreNumber>
              <ScoreLabel>Quiz Completed</ScoreLabel>
            </ScoreDisplay>
            
            <PerformanceMessage scorePercentage={scorePercentage}>
              {getPerformanceMessage(scorePercentage)}
            </PerformanceMessage>
          </ScoreSection>

          <StatsGrid>
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <StatCard key={index} style={{ '--delay': `${index * 0.1}s` } as React.CSSProperties}>
                  <StatIcon color={stat.color}>
                    <IconComponent size={24} />
                  </StatIcon>
                  <StatValue>{stat.value}</StatValue>
                  <StatLabel>{stat.label}</StatLabel>
                </StatCard>
              );
            })}
          </StatsGrid>

          {isGeneratingFeedback ? (
            <LoadingFeedback>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
                <div className="spin" style={{ width: '24px', height: '24px', border: '3px solid #e2e8f0', borderTop: '3px solid #6366f1', borderRadius: '50%' }}></div>
                Generating personalized feedback...
              </div>
            </LoadingFeedback>
          ) : feedback ? (
            <FeedbackSection>
              <FeedbackCard>
                <FeedbackTitle>
                  <Star size={24} color="#f59e0b" />
                  Personalized Feedback
                </FeedbackTitle>
                <FeedbackText>{feedback.message}</FeedbackText>
              </FeedbackCard>

              <FeedbackCard>
                <FeedbackTitle>
                  <TrendingUp size={24} color="#10b981" />
                  Encouragement
                </FeedbackTitle>
                <FeedbackText>{feedback.encouragement}</FeedbackText>
              </FeedbackCard>

              {feedback.recommendations && feedback.recommendations.length > 0 && (
                <FeedbackCard>
                  <FeedbackTitle>
                    <BookOpen size={24} color="#8b5cf6" />
                    Recommendations
                  </FeedbackTitle>
                  <RecommendationsList>
                    {feedback.recommendations.map((recommendation, index) => (
                      <RecommendationItem key={index}>
                        <RecommendationIcon>{index + 1}</RecommendationIcon>
                        {recommendation}
                      </RecommendationItem>
                    ))}
                  </RecommendationsList>
                </FeedbackCard>
              )}
            </FeedbackSection>
          ) : null}

          <ActionButtons>
            <Button
              variant="outline"
              size="large"
              onClick={resetQuiz}
            >
              <RotateCcw size={20} />
              Try Another Topic
            </Button>
            
            <Button
              variant="primary"
              size="large"
              onClick={resetApp}
            >
              <Home size={20} />
              Back to Topics
            </Button>

            <Button
              variant="ghost"
              size="large"
              onClick={() => {
                // Share functionality
                if (navigator.share) {
                  navigator.share({
                    title: 'AI Quiz Results',
                    text: `I scored ${scorePercentage}% on the ${topic.name} quiz!`,
                    url: window.location.href
                  });
                }
              }}
            >
              <Share size={20} />
              Share Results
            </Button>
          </ActionButtons>
        </ResultsCard>
      </Container>
    </ResultsContainer>
  );
};