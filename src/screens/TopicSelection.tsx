import React from 'react';
import styled from 'styled-components';
import { Brain, Heart, Cpu, Atom, Clock, Palette, Trophy, BookOpen, AlertCircle, X } from 'lucide-react';
import { Topic } from '../types';
import { Container, Card } from '../components/ThemeProvider';
import { useAppContext } from '../context/AppContext';

const topics: Topic[] = [
  {
    id: 'wellness',
    name: 'Wellness & Health',
    description: 'Explore physical and mental well-being, nutrition, and lifestyle habits',
    icon: 'Heart',
    gradient: ['#a8edea', '#fed6e3'],
    difficulty: 'Medium'
  },
  {
    id: 'tech',
    name: 'Tech Trends',
    description: 'Discover the latest in technology, AI, and digital innovations',
    icon: 'Cpu',
    gradient: ['#667eea', '#764ba2'],
    difficulty: 'Medium'
  },
  {
    id: 'science',
    name: 'Science & Nature',
    description: 'Journey through scientific discoveries and natural phenomena',
    icon: 'Atom',
    gradient: ['#ffecd2', '#fcb69f'],
    difficulty: 'Hard'
  },
  {
    id: 'history',
    name: 'History & Culture',
    description: 'Travel through time and explore human civilization',
    icon: 'Clock',
    gradient: ['#d299c2', '#fef9d7'],
    difficulty: 'Medium'
  },
  {
    id: 'arts',
    name: 'Arts & Literature',
    description: 'Dive into creative expressions and literary masterpieces',
    icon: 'Palette',
    gradient: ['#fdbb2d', '#22c1c3'],
    difficulty: 'Medium'
  },
  {
    id: 'sports',
    name: 'Sports & Recreation',
    description: 'Test your knowledge of sports, games, and athletic achievements',
    icon: 'Trophy',
    gradient: ['#89f7fe', '#66a6ff'],
    difficulty: 'Easy'
  }
];

const TopicSelectionContainer = styled.div`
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
    background: radial-gradient(ellipse at top, rgba(99, 102, 241, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;
  position: relative;
  z-index: 2;
`;

const MainTitle = styled.h1`
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  background: ${props => props.theme.gradients.primary};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 16px;
  line-height: 1.2;
`;

const Subtitle = styled.p`
  font-size: 1.25rem;
  color: ${props => props.theme.colors.text.secondary};
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const TopicsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const TopicCard = styled(Card)<{ gradient: string[] }>`
  position: relative;
  padding: 32px;
  cursor: pointer;
  transition: all ${props => props.theme.animations.medium};
  background: ${props => `linear-gradient(135deg, ${props.gradient[0]} 0%, ${props.gradient[1]} 100%)`};
  border: none;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${props => props.theme.colors.background.overlay};
    opacity: 0;
    transition: opacity ${props => props.theme.animations.fast};
  }
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    
    &::before {
      opacity: 1;
    }
  }
  
  &:active {
    transform: translateY(-4px) scale(1.01);
  }
`;

const TopicContent = styled.div`
  position: relative;
  z-index: 2;
  color: white;
`;

const TopicIcon = styled.div`
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

const TopicName = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const TopicDescription = styled.p`
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.5;
  margin-bottom: 16px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
`;

const DifficultyBadge = styled.span<{ difficulty: string }>`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
`;

const Footer = styled.div`
  text-align: center;
  margin-top: 40px;
  position: relative;
  z-index: 2;
`;

const FooterText = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  font-size: 1rem;
  margin-bottom: 20px;
`;

const ErrorMessage = styled.div`
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #dc2626;
  padding: 16px 20px;
  border-radius: 12px;
  margin: 20px auto;
  max-width: 600px;
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #fca5a5;
  position: relative;
  animation: fadeIn 0.3s ease-out;
`;

const ErrorCloseButton = styled.button`
  background: none;
  border: none;
  color: #dc2626;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 8px;
  top: 8px;
  
  &:hover {
    background: rgba(220, 38, 38, 0.1);
  }
`;

const getIcon = (iconName: string) => {
  const icons = {
    Heart: Heart,
    Cpu: Cpu,
    Atom: Atom,
    Clock: Clock,
    Palette: Palette,
    Trophy: Trophy,
    BookOpen: BookOpen,
    Brain: Brain
  };
  
  const IconComponent = icons[iconName as keyof typeof icons] || Brain;
  return <IconComponent size={32} />;
};

export const TopicSelection: React.FC = () => {
  const { state, startQuiz, dispatch } = useAppContext();

  const handleTopicSelect = (topic: Topic) => {
    startQuiz(topic);
  };

  const handleCloseError = () => {
    dispatch({ type: 'SET_ERROR', error: null });
  };

  return (
    <TopicSelectionContainer className="fade-in">
      <Container>
        <Header>
          <MainTitle>AI Knowledge Quiz</MainTitle>
          <Subtitle>
            Choose a topic and challenge yourself with AI-generated questions. 
            Each quiz is uniquely crafted to test your knowledge and expand your understanding.
          </Subtitle>
        </Header>

        {state.error && (
          <ErrorMessage>
            <AlertCircle size={20} />
            <div style={{ flex: 1 }}>
              <strong>Oops! Something went wrong</strong>
              <br />
              {state.error}
            </div>
            <ErrorCloseButton onClick={handleCloseError}>
              <X size={16} />
            </ErrorCloseButton>
          </ErrorMessage>
        )}

        <TopicsGrid>
          {topics.map((topic, index) => (
            <TopicCard
              key={topic.id}
              gradient={topic.gradient}
              onClick={() => handleTopicSelect(topic)}
              className="slide-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <TopicContent>
                <TopicIcon>
                  {getIcon(topic.icon)}
                </TopicIcon>
                <TopicName>{topic.name}</TopicName>
                <TopicDescription>{topic.description}</TopicDescription>
                <DifficultyBadge difficulty={topic.difficulty}>
                  {topic.difficulty}
                </DifficultyBadge>
              </TopicContent>
            </TopicCard>
          ))}
        </TopicsGrid>

        <Footer>
          <FooterText>
            🧠 Powered by AI • ✨ Personalized Experience • 📊 Detailed Feedback
          </FooterText>
        </Footer>
      </Container>
    </TopicSelectionContainer>
  );
};