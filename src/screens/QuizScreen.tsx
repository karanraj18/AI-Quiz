import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { ChevronLeft, ChevronRight, Check, X, Clock, Flag } from 'lucide-react';
import { Container, Button, ProgressBar } from '../components/ThemeProvider';
import { useAppContext } from '../context/AppContext';
import { QuizProgress, QuizResult } from '../types';

const QuizContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background.primary};
  padding: 20px 0;
`;

const QuizHeader = styled.div`
  background: ${props => props.theme.colors.background.card};
  border-bottom: 1px solid ${props => props.theme.colors.border.light};
  padding: 20px 0;
  margin-bottom: 30px;
  box-shadow: ${props => props.theme.colors.shadow.small};
`;

const HeaderContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const QuizInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
`;

const TopicBadge = styled.div<{ gradient: string }>`
  padding: 8px 16px;
  border-radius: 20px;
  background: ${props => props.gradient};
  color: white;
  font-weight: 600;
  font-size: 0.875rem;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
`;

const ProgressInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  color: ${props => props.theme.colors.text.secondary};
  font-size: 0.875rem;
`;

const ProgressSection = styled.div`
  flex: 1;
  max-width: 400px;
`;

const ProgressLabel = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text.secondary};
`;

const QuizCard = styled.div`
  background: ${props => props.theme.colors.background.card};
  border-radius: 20px;
  padding: 40px;
  box-shadow: ${props => props.theme.colors.shadow.large};
  border: 1px solid ${props => props.theme.colors.border.light};
  margin-bottom: 30px;
  
  @media (max-width: 768px) {
    padding: 24px;
    margin: 0 16px 30px;
  }
`;

const QuestionNumber = styled.div`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.text.tertiary};
  margin-bottom: 16px;
  font-weight: 600;
`;

const Question = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 32px;
  line-height: 1.4;
  
  @media (max-width: 768px) {
    font-size: 1.25rem;
    margin-bottom: 24px;
  }
`;

const OptionsGrid = styled.div`
  display: grid;
  gap: 16px;
  margin-bottom: 40px;
`;

const Option = styled.button<{ selected: boolean; isCorrect?: boolean; isWrong?: boolean; showAnswer?: boolean }>`
  padding: 20px 24px;
  border-radius: 12px;
  border: 2px solid ${props => 
    props.showAnswer 
      ? props.isCorrect 
        ? props.theme.colors.success 
        : props.isWrong 
          ? props.theme.colors.error 
          : props.theme.colors.border.light
      : props.selected 
        ? props.theme.colors.primary 
        : props.theme.colors.border.light
  };
  background: ${props => 
    props.showAnswer
      ? props.isCorrect
        ? `${props.theme.colors.success}10`
        : props.isWrong
          ? `${props.theme.colors.error}10`
          : props.theme.colors.background.card
      : props.selected 
        ? `${props.theme.colors.primary}10` 
        : props.theme.colors.background.card
  };
  color: ${props => props.theme.colors.text.primary};
  font-size: 1rem;
  font-weight: 500;
  text-align: left;
  cursor: ${props => props.showAnswer ? 'default' : 'pointer'};
  transition: all ${props => props.theme.animations.medium};
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  
  &:hover:not(:disabled) {
    ${props => !props.showAnswer && `
      transform: translateY(-2px);
      box-shadow: ${props.theme.colors.shadow.medium};
    `}
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
`;

const OptionLetter = styled.div<{ selected: boolean; isCorrect?: boolean; isWrong?: boolean; showAnswer?: boolean }>`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${props => 
    props.showAnswer
      ? props.isCorrect
        ? props.theme.colors.success
        : props.isWrong
          ? props.theme.colors.error
          : props.theme.colors.border.medium
      : props.selected 
        ? props.theme.colors.primary 
        : props.theme.colors.border.medium
  };
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
  flex-shrink: 0;
`;

const OptionText = styled.span`
  flex: 1;
`;

const OptionIcon = styled.div`
  margin-left: auto;
  opacity: 0.8;
`;

const NavigationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 16px;
  }
`;

const NavigationButtons = styled.div`
  display: flex;
  gap: 12px;
`;

const QuestionInfo = styled.div`
  text-align: center;
  color: ${props => props.theme.colors.text.secondary};
  font-size: 0.875rem;
`;



export const QuizScreen: React.FC = () => {
  const { state, completeQuiz } = useAppContext();
  const [progress, setProgress] = useState<QuizProgress>({
    currentQuestionIndex: 0,
    answeredQuestions: new Set(),
    userAnswers: [],
    timeStarted: new Date(),
    timePerQuestion: []
  });
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState(new Date());

  const quiz = state.currentQuiz;
  const currentQuestion = quiz?.questions[progress.currentQuestionIndex];

  useEffect(() => {
    if (quiz) {
      setProgress(prev => ({
        ...prev,
        userAnswers: new Array(quiz.questions.length).fill(null)
      }));
    }
  }, [quiz]);

  useEffect(() => {
    setQuestionStartTime(new Date());
    setSelectedAnswer(progress.userAnswers[progress.currentQuestionIndex]);
    setShowExplanation(false);
  }, [progress.currentQuestionIndex, progress.userAnswers]);

  const handleAnswerSelect = (answerIndex: number) => {
    if (showExplanation) return;
    
    setSelectedAnswer(answerIndex);
    const timeSpent = new Date().getTime() - questionStartTime.getTime();
    
    setProgress(prev => {
      const newAnswers = [...prev.userAnswers];
      newAnswers[prev.currentQuestionIndex] = answerIndex;
      
      const newTimePerQuestion = [...prev.timePerQuestion];
      newTimePerQuestion[prev.currentQuestionIndex] = timeSpent;
      
      return {
        ...prev,
        userAnswers: newAnswers,
        answeredQuestions: new Set(Array.from(prev.answeredQuestions).concat([prev.currentQuestionIndex])),
        timePerQuestion: newTimePerQuestion
      };
    });

    // Show explanation after a brief delay
    setTimeout(() => {
      setShowExplanation(true);
    }, 500);
  };

  const handleNext = () => {
    if (!quiz) return;
    
    if (progress.currentQuestionIndex < quiz.questions.length - 1) {
      setProgress(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1
      }));
    } else {
      // Quiz completed
      const correctAnswers = progress.userAnswers.map((answer, index) => 
        answer === quiz.questions[index].correctAnswer ? index : -1
      ).filter(index => index !== -1);

      const result: QuizResult = {
        score: correctAnswers.length,
        totalQuestions: quiz.questions.length,
        correctAnswers,
        userAnswers: progress.userAnswers,
        completedAt: new Date()
      };

      completeQuiz(result);
    }
  };

  const handlePrevious = () => {
    if (progress.currentQuestionIndex > 0) {
      setProgress(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1
      }));
    }
  };

  const canProceed = selectedAnswer !== null && showExplanation;
  const isLastQuestion = quiz && progress.currentQuestionIndex === quiz.questions.length - 1;
  
  const progressPercentage = quiz 
    ? ((progress.currentQuestionIndex + 1) / quiz.questions.length) * 100 
    : 0;

  const getTopicGradient = (topicId: string) => {
    const gradients: Record<string, string> = {
      wellness: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      tech: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      science: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      history: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
      arts: 'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
      sports: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
    };
    return gradients[topicId] || gradients.tech;
  };

  if (!quiz || !currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <QuizContainer className="fade-in">
      <QuizHeader>
        <Container>
          <HeaderContent>
            <QuizInfo>
              <TopicBadge gradient={getTopicGradient(state.selectedTopic?.id || 'tech')}>
                {state.selectedTopic?.name}
              </TopicBadge>
              <ProgressInfo>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Clock size={16} />
                  Question {progress.currentQuestionIndex + 1} of {quiz.questions.length}
                </div>
              </ProgressInfo>
            </QuizInfo>
            
            <ProgressSection>
              <ProgressLabel>
                <span>Progress</span>
                <span>{Math.round(progressPercentage)}%</span>
              </ProgressLabel>
              <ProgressBar progress={progressPercentage} />
            </ProgressSection>
          </HeaderContent>
        </Container>
      </QuizHeader>

      <Container>
        <QuizCard>
          <QuestionNumber>
            Question {progress.currentQuestionIndex + 1}
          </QuestionNumber>
          
          <Question>{currentQuestion.question}</Question>
          
          <OptionsGrid>
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const isWrong = showExplanation && isSelected && !isCorrect;
              
              return (
                <Option
                  key={index}
                  selected={isSelected}
                  isCorrect={showExplanation && isCorrect}
                  isWrong={isWrong}
                  showAnswer={showExplanation}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showExplanation}
                >
                  <OptionLetter
                    selected={isSelected}
                    isCorrect={showExplanation && isCorrect}
                    isWrong={isWrong}
                    showAnswer={showExplanation}
                  >
                    {String.fromCharCode(65 + index)}
                  </OptionLetter>
                  <OptionText>{option}</OptionText>
                  {showExplanation && (
                    <OptionIcon>
                      {isCorrect ? (
                        <Check size={20} color="green" />
                      ) : isWrong ? (
                        <X size={20} color="red" />
                      ) : null}
                    </OptionIcon>
                  )}
                </Option>
              );
            })}
          </OptionsGrid>

          {showExplanation && currentQuestion.explanation && (
            <div style={{ 
              background: '#f8fafc', 
              padding: '16px 20px', 
              borderRadius: '12px', 
              marginBottom: '32px',
              border: '1px solid #e2e8f0' 
            }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                marginBottom: '8px',
                color: '#64748b',
                fontSize: '0.875rem',
                fontWeight: '600'
              }}>
                <Flag size={16} />
                Explanation
              </div>
              <p style={{ 
                color: '#475569', 
                lineHeight: '1.6',
                margin: 0
              }}>
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <NavigationContainer>
            <NavigationButtons>
              <Button
                variant="ghost"
                onClick={handlePrevious}
                disabled={progress.currentQuestionIndex === 0}
              >
                <ChevronLeft size={20} />
                Previous
              </Button>
            </NavigationButtons>

            <QuestionInfo>
              {progress.answeredQuestions.size} of {quiz.questions.length} answered
            </QuestionInfo>

            <NavigationButtons>
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={!canProceed}
              >
                {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
                <ChevronRight size={20} />
              </Button>
            </NavigationButtons>
          </NavigationContainer>
        </QuizCard>
      </Container>
    </QuizContainer>
  );
};