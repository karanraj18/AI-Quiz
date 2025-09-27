import axios from 'axios';
import { Question, Quiz, AIFeedback } from '../types';

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || 'AIzaSyBiFBMc6rke9MWzZrXjY-WoeuLyIDgG2vU';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

export class AIService {
  // Fallback quiz questions in case AI service fails
  private static getFallbackQuiz(topic: string): Quiz {
    const fallbackQuestions: { [key: string]: Question[] } = {
      'Wellness & Health': [
        {
          id: 1,
          question: "What is the recommended amount of daily water intake for adults?",
          options: ["4 glasses", "6 glasses", "8 glasses", "10 glasses"],
          correctAnswer: 2,
          explanation: "The general recommendation is about 8 glasses (64 ounces) of water per day for adults."
        },
        {
          id: 2,
          question: "Which nutrient is essential for bone health?",
          options: ["Vitamin A", "Vitamin C", "Calcium", "Iron"],
          correctAnswer: 2,
          explanation: "Calcium is crucial for building and maintaining strong bones and teeth."
        },
        {
          id: 3,
          question: "How many hours of sleep do adults typically need per night?",
          options: ["5-6 hours", "7-9 hours", "10-12 hours", "4-5 hours"],
          correctAnswer: 1,
          explanation: "Most adults need 7-9 hours of quality sleep per night for optimal health."
        },
        {
          id: 4,
          question: "What is the benefit of regular exercise?",
          options: ["Better mood only", "Weight control only", "Improved cardiovascular health", "All of the above"],
          correctAnswer: 3,
          explanation: "Regular exercise provides multiple benefits including better mood, weight control, and improved cardiovascular health."
        },
        {
          id: 5,
          question: "Which of these is a sign of dehydration?",
          options: ["Dark yellow urine", "Frequent urination", "Excessive sweating", "Increased appetite"],
          correctAnswer: 0,
          explanation: "Dark yellow urine is a common sign of dehydration, indicating the body needs more fluids."
        },
        {
          id: 6,
          question: "What is the recommended frequency for strength training?",
          options: ["Daily", "2-3 times per week", "Once a week", "Once a month"],
          correctAnswer: 1,
          explanation: "Strength training 2-3 times per week allows for proper muscle recovery and growth."
        },
        {
          id: 7,
          question: "Which vitamin is produced when skin is exposed to sunlight?",
          options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"],
          correctAnswer: 2,
          explanation: "Vitamin D is synthesized in the skin when exposed to UVB radiation from sunlight."
        },
        {
          id: 8,
          question: "What is the main benefit of meditation for health?",
          options: ["Increased appetite", "Stress reduction", "Faster metabolism", "Better eyesight"],
          correctAnswer: 1,
          explanation: "Meditation is primarily beneficial for reducing stress and promoting mental well-being."
        },
        {
          id: 9,
          question: "How many servings of fruits and vegetables are recommended daily?",
          options: ["2-3 servings", "5-9 servings", "10-12 servings", "1 serving"],
          correctAnswer: 1,
          explanation: "Health experts recommend 5-9 servings of fruits and vegetables daily for optimal nutrition."
        },
        {
          id: 10,
          question: "What is the ideal room temperature for good sleep?",
          options: ["75-80°F (24-27°C)", "60-67°F (15-19°C)", "80-85°F (27-29°C)", "50-55°F (10-13°C)"],
          correctAnswer: 1,
          explanation: "A cooler room temperature of 60-67°F (15-19°C) is ideal for quality sleep."
        }
      ],
      'Tech Trends': [
        {
          id: 1,
          question: "What does AI stand for?",
          options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Integration", "Automated Integration"],
          correctAnswer: 1,
          explanation: "AI stands for Artificial Intelligence, referring to machines designed to mimic human intelligence."
        },
        {
          id: 2,
          question: "Which technology enables secure, decentralized transactions?",
          options: ["Cloud Computing", "Blockchain", "Virtual Reality", "Internet of Things"],
          correctAnswer: 1,
          explanation: "Blockchain technology enables secure, decentralized transactions without intermediaries."
        },
        {
          id: 3,
          question: "What is the primary purpose of machine learning?",
          options: ["To replace humans", "To learn from data and make predictions", "To create robots", "To store data"],
          correctAnswer: 1,
          explanation: "Machine learning enables systems to learn from data and make predictions or decisions."
        },
        {
          id: 4,
          question: "Which company developed ChatGPT?",
          options: ["Google", "Microsoft", "OpenAI", "Meta"],
          correctAnswer: 2,
          explanation: "ChatGPT was developed by OpenAI, though Microsoft has invested heavily in the company."
        },
        {
          id: 5,
          question: "What does IoT stand for?",
          options: ["Internet of Things", "Integration of Technology", "International Online Trading", "Intelligent Operating Technology"],
          correctAnswer: 0,
          explanation: "IoT stands for Internet of Things, referring to interconnected smart devices."
        },
        {
          id: 6,
          question: "Which technology is essential for autonomous vehicles?",
          options: ["Bluetooth", "LiDAR", "WiFi", "Radio"],
          correctAnswer: 1,
          explanation: "LiDAR (Light Detection and Ranging) is crucial for autonomous vehicles to detect and map their surroundings."
        },
        {
          id: 7,
          question: "What is quantum computing?",
          options: ["Faster traditional computing", "Computing using quantum mechanical phenomena", "Cloud-based computing", "Mobile computing"],
          correctAnswer: 1,
          explanation: "Quantum computing uses quantum mechanical phenomena like superposition and entanglement to process information."
        },
        {
          id: 8,
          question: "What does VR stand for?",
          options: ["Video Recording", "Virtual Reality", "Voice Recognition", "Variable Rate"],
          correctAnswer: 1,
          explanation: "VR stands for Virtual Reality, an immersive technology that creates simulated environments."
        },
        {
          id: 9,
          question: "Which programming language is most commonly used for AI and machine learning?",
          options: ["Java", "C++", "Python", "JavaScript"],
          correctAnswer: 2,
          explanation: "Python is widely used in AI and machine learning due to its extensive libraries and ease of use."
        },
        {
          id: 10,
          question: "What is 5G technology?",
          options: ["Fifth generation of wireless technology", "A gaming platform", "A type of computer processor", "A social media platform"],
          correctAnswer: 0,
          explanation: "5G is the fifth generation of wireless technology, offering faster speeds and lower latency than previous generations."
        }
      ],
      'Science & Nature': [
        {
          id: 1,
          question: "What is the chemical symbol for gold?",
          options: ["Go", "Gd", "Au", "Ag"],
          correctAnswer: 2,
          explanation: "The chemical symbol for gold is Au, derived from the Latin word 'aurum'."
        },
        {
          id: 2,
          question: "How many chambers does a human heart have?",
          options: ["2", "3", "4", "5"],
          correctAnswer: 2,
          explanation: "The human heart has four chambers: two atria and two ventricles."
        },
        {
          id: 3,
          question: "What gas do plants absorb from the atmosphere during photosynthesis?",
          options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
          correctAnswer: 2,
          explanation: "Plants absorb carbon dioxide from the atmosphere and convert it to oxygen during photosynthesis."
        },
        {
          id: 4,
          question: "What is the speed of light in a vacuum?",
          options: ["300,000 km/s", "150,000 km/s", "299,792,458 m/s", "Both A and C"],
          correctAnswer: 3,
          explanation: "The speed of light is approximately 300,000 km/s or exactly 299,792,458 m/s."
        },
        {
          id: 5,
          question: "Which planet is known as the Red Planet?",
          options: ["Venus", "Mars", "Jupiter", "Mercury"],
          correctAnswer: 1,
          explanation: "Mars is known as the Red Planet due to iron oxide (rust) on its surface."
        },
        {
          id: 6,
          question: "What is the hardest natural substance on Earth?",
          options: ["Gold", "Iron", "Diamond", "Quartz"],
          correctAnswer: 2,
          explanation: "Diamond is the hardest naturally occurring substance, ranking 10 on the Mohs scale."
        },
        {
          id: 7,
          question: "How many bones are in an adult human body?",
          options: ["186", "206", "226", "246"],
          correctAnswer: 1,
          explanation: "An adult human skeleton typically has 206 bones."
        },
        {
          id: 8,
          question: "What is the largest organ in the human body?",
          options: ["Brain", "Liver", "Heart", "Skin"],
          correctAnswer: 3,
          explanation: "The skin is the largest organ in the human body, covering the entire surface."
        },
        {
          id: 9,
          question: "What gas makes up about 78% of Earth's atmosphere?",
          options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
          correctAnswer: 2,
          explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere."
        },
        {
          id: 10,
          question: "Which scientist developed the theory of evolution by natural selection?",
          options: ["Albert Einstein", "Isaac Newton", "Charles Darwin", "Marie Curie"],
          correctAnswer: 2,
          explanation: "Charles Darwin developed the theory of evolution by natural selection."
        }
      ],
      'Sports & Recreation': [
        {
          id: 1,
          question: "How many players are on a basketball team during a game?",
          options: ["4", "5", "6", "7"],
          correctAnswer: 1,
          explanation: "Each basketball team has 5 players on the court during a game."
        },
        {
          id: 2,
          question: "In which sport would you perform a slam dunk?",
          options: ["Tennis", "Basketball", "Volleyball", "Soccer"],
          correctAnswer: 1,
          explanation: "A slam dunk is performed in basketball when a player forcefully puts the ball through the hoop."
        },
        {
          id: 3,
          question: "How often are the Summer Olympics held?",
          options: ["Every 2 years", "Every 3 years", "Every 4 years", "Every 5 years"],
          correctAnswer: 2,
          explanation: "The Summer Olympics are held every four years, with some exceptions due to world events."
        },
        {
          id: 4,
          question: "What is the maximum score possible in ten-pin bowling?",
          options: ["200", "250", "300", "350"],
          correctAnswer: 2,
          explanation: "A perfect game in ten-pin bowling scores 300 points, achieved by bowling 12 strikes."
        },
        {
          id: 5,
          question: "In soccer, what is it called when a player scores three goals in one game?",
          options: ["Triple", "Hat trick", "Grand slam", "Perfect game"],
          correctAnswer: 1,
          explanation: "A hat trick occurs when a player scores three goals in a single game."
        },
        {
          id: 6,
          question: "How many periods are in a regulation hockey game?",
          options: ["2", "3", "4", "5"],
          correctAnswer: 1,
          explanation: "A regulation hockey game consists of three periods, each lasting 20 minutes."
        },
        {
          id: 7,
          question: "What is the diameter of a basketball hoop in inches?",
          options: ["16 inches", "18 inches", "20 inches", "22 inches"],
          correctAnswer: 1,
          explanation: "A basketball hoop has a diameter of 18 inches."
        },
        {
          id: 8,
          question: "In tennis, what score comes after deuce?",
          options: ["Game point", "Advantage", "Match point", "Set point"],
          correctAnswer: 1,
          explanation: "After deuce, the next point gives a player 'advantage' - they need to win by two points."
        },
        {
          id: 9,
          question: "How many players are on a volleyball team on the court at one time?",
          options: ["4", "5", "6", "7"],
          correctAnswer: 2,
          explanation: "Each volleyball team has 6 players on the court at one time."
        },
        {
          id: 10,
          question: "What is the regulation weight of a bowling ball?",
          options: ["Up to 14 pounds", "Up to 16 pounds", "Up to 18 pounds", "Up to 20 pounds"],
          correctAnswer: 1,
          explanation: "The maximum regulation weight for a bowling ball is 16 pounds."
        }
      ],
      'History & Culture': [
        {
          id: 1,
          question: "Which ancient wonder of the world was located in Egypt?",
          options: ["Hanging Gardens of Babylon", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
          correctAnswer: 2,
          explanation: "The Great Pyramid of Giza is the only ancient wonder still standing today."
        },
        {
          id: 2,
          question: "Who painted the ceiling of the Sistine Chapel?",
          options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
          correctAnswer: 1,
          explanation: "Michelangelo painted the famous ceiling of the Sistine Chapel between 1508 and 1512."
        },
        {
          id: 3,
          question: "The Renaissance period began in which country?",
          options: ["France", "Germany", "Italy", "England"],
          correctAnswer: 2,
          explanation: "The Renaissance began in Italy during the 14th century, particularly in Florence."
        },
        {
          id: 4,
          question: "Which empire was ruled by Julius Caesar?",
          options: ["Greek Empire", "Roman Empire", "Persian Empire", "Byzantine Empire"],
          correctAnswer: 1,
          explanation: "Julius Caesar was a Roman general and statesman who played a critical role in the Roman Empire."
        },
        {
          id: 5,
          question: "In which year did World War II end?",
          options: ["1944", "1945", "1946", "1947"],
          correctAnswer: 1,
          explanation: "World War II ended in 1945 with Japan's surrender on September 2."
        },
        {
          id: 6,
          question: "Which civilization built Machu Picchu?",
          options: ["Aztec", "Maya", "Inca", "Olmec"],
          correctAnswer: 2,
          explanation: "Machu Picchu was built by the Inca civilization in the 15th century."
        },
        {
          id: 7,
          question: "The Berlin Wall fell in which year?",
          options: ["1987", "1989", "1991", "1993"],
          correctAnswer: 1,
          explanation: "The Berlin Wall fell on November 9, 1989, marking the beginning of German reunification."
        },
        {
          id: 8,
          question: "Who was the first person to walk on the moon?",
          options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
          correctAnswer: 1,
          explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969."
        },
        {
          id: 9,
          question: "The Great Wall of China was primarily built to protect against invasions from which direction?",
          options: ["South", "East", "West", "North"],
          correctAnswer: 3,
          explanation: "The Great Wall was built primarily to protect against invasions from the north, particularly from Mongol tribes."
        },
        {
          id: 10,
          question: "Which ancient Greek philosopher taught Alexander the Great?",
          options: ["Socrates", "Plato", "Aristotle", "Pythagoras"],
          correctAnswer: 2,
          explanation: "Aristotle was the tutor of Alexander the Great and taught him philosophy, politics, and science."
        }
      ],
      'Arts & Literature': [
        {
          id: 1,
          question: "Who wrote the novel '1984'?",
          options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
          correctAnswer: 1,
          explanation: "George Orwell wrote the dystopian novel '1984', published in 1949."
        },
        {
          id: 2,
          question: "Which art movement is Pablo Picasso most associated with?",
          options: ["Impressionism", "Surrealism", "Cubism", "Abstract Expressionism"],
          correctAnswer: 2,
          explanation: "Pablo Picasso co-founded the Cubist movement, which revolutionized European painting."
        },
        {
          id: 3,
          question: "What is the first book in the Harry Potter series?",
          options: ["Chamber of Secrets", "Philosopher's Stone", "Prisoner of Azkaban", "Goblet of Fire"],
          correctAnswer: 1,
          explanation: "The first Harry Potter book is 'Harry Potter and the Philosopher's Stone' (or 'Sorcerer's Stone' in the US)."
        },
        {
          id: 4,
          question: "Who composed 'The Four Seasons'?",
          options: ["Johann Sebastian Bach", "Wolfgang Amadeus Mozart", "Antonio Vivaldi", "Ludwig van Beethoven"],
          correctAnswer: 2,
          explanation: "Antonio Vivaldi composed 'The Four Seasons', a set of four violin concertos."
        },
        {
          id: 5,
          question: "Which Shakespeare play features the characters Romeo and Juliet?",
          options: ["Hamlet", "Macbeth", "Romeo and Juliet", "Othello"],
          correctAnswer: 2,
          explanation: "Romeo and Juliet is one of Shakespeare's most famous tragedies about young star-crossed lovers."
        },
        {
          id: 6,
          question: "Who painted 'The Starry Night'?",
          options: ["Claude Monet", "Vincent van Gogh", "Paul Cézanne", "Edgar Degas"],
          correctAnswer: 1,
          explanation: "Vincent van Gogh painted 'The Starry Night' in 1889 while at the Saint-Paul-de-Mausole asylum."
        },
        {
          id: 7,
          question: "What literary device is used when an author gives human characteristics to non-human things?",
          options: ["Metaphor", "Simile", "Personification", "Alliteration"],
          correctAnswer: 2,
          explanation: "Personification is the literary device that gives human characteristics to non-human things."
        },
        {
          id: 8,
          question: "Who wrote 'To Kill a Mockingbird'?",
          options: ["Harper Lee", "Toni Morrison", "Maya Angelou", "Flannery O'Connor"],
          correctAnswer: 0,
          explanation: "Harper Lee wrote 'To Kill a Mockingbird', published in 1960."
        },
        {
          id: 9,
          question: "Which dance style originated in Argentina?",
          options: ["Flamenco", "Tango", "Salsa", "Samba"],
          correctAnswer: 1,
          explanation: "The Tango originated in the working-class neighborhoods of Buenos Aires, Argentina."
        },
        {
          id: 10,
          question: "What does 'Renaissance' mean in French?",
          options: ["Revival", "Rebirth", "Revolution", "Renewal"],
          correctAnswer: 1,
          explanation: "Renaissance means 'rebirth' in French, referring to the cultural rebirth that occurred in Europe."
        }
      ]
    };

    const questions = fallbackQuestions[topic] || fallbackQuestions['Tech Trends'];
    
    // Randomly select 5 questions from the available pool and shuffle them
    const shuffledQuestions = [...questions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5) // Take only 5 questions
      .map((question, index) => ({
        ...question,
        id: index + 1
      }));
    
    return {
      id: `fallback_quiz_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      topic,
      questions: shuffledQuestions,
      createdAt: new Date()
    };
  }

  private static async makeGeminiRequest(prompt: string, retries = 3): Promise<string> {
    console.log('Making Gemini API request with retries:', retries);
    console.log('Prompt length:', prompt.length);
    
    try {
      console.log('Sending request to Gemini API...');
      const response = await axios.post(
        `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [{ text: prompt }]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('Received response from Gemini API');
      console.log('Response status:', response.status);
      console.log('Response data:', response.data);

      const geminiResponse = response.data as GeminiResponse;
      
      if (!geminiResponse.candidates || geminiResponse.candidates.length === 0) {
        throw new Error('No response from Gemini API');
      }

      const responseText = geminiResponse.candidates[0].content.parts[0].text;
      console.log('Response text:', responseText);
      
      return responseText;
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      if (axios.isAxiosError(error)) {
        console.error('Axios error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          message: error.message
        });
      }
      
      if (retries > 0 && axios.isAxiosError(error)) {
        console.log(`Retrying... ${retries} attempts left`);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return this.makeGeminiRequest(prompt, retries - 1);
      }
      
      throw new Error('Failed to get response from AI service');
    }
  }

  private static parseJsonResponse(responseText: string): any {
    try {
      // Remove any markdown code blocks or extra formatting
      const cleanedText = responseText
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .replace(/^\s*[\r\n]/gm, '')
        .trim();

      // Find the JSON object in the response
      const jsonStart = cleanedText.indexOf('{');
      const jsonEnd = cleanedText.lastIndexOf('}') + 1;
      
      if (jsonStart === -1 || jsonEnd === 0) {
        throw new Error('No JSON object found in response');
      }

      const jsonString = cleanedText.substring(jsonStart, jsonEnd);
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('JSON Parse Error:', error);
      console.log('Response Text:', responseText);
      throw new Error('Failed to parse AI response as JSON');
    }
  }

  static async generateQuiz(topic: string, difficulty: string = 'Medium'): Promise<Quiz> {
    console.log(`Starting quiz generation for topic: ${topic}, difficulty: ${difficulty}`);
    
    // Generate random elements to ensure variety
    const randomSeed = Math.random().toString(36).substring(7);
    const timestamp = Date.now();
    const randomAspects = [
      'focus on practical applications',
      'include historical context', 
      'emphasize current trends',
      'cover fundamental concepts',
      'include real-world examples',
      'focus on recent developments'
    ];
    const randomAspect = randomAspects[Math.floor(Math.random() * randomAspects.length)];
    
    // First, test the API connection
    console.log('Testing API connection...');
    try {
      // Try to generate quiz with AI
      const prompt = `Generate a unique quiz about "${topic}" with difficulty level "${difficulty}". 
      
      Special instructions for this generation (ID: ${randomSeed}-${timestamp}): ${randomAspect}.
      
      Create exactly 5 multiple choice questions. Each question should have 4 options labeled A, B, C, D.
      
      IMPORTANT: Return ONLY a valid JSON object in this exact format (no additional text, no markdown, no code blocks):
      
      {
        "questions": [
          {
            "question": "What is the main benefit of regular exercise?",
            "options": ["Better sleep", "Weight loss", "Improved cardiovascular health", "All of the above"],
            "correctAnswer": 3,
            "explanation": "Regular exercise provides multiple benefits including better sleep, weight management, and improved cardiovascular health."
          }
        ]
      }
      
      Requirements:
      - Each question should be clear and concise
      - Options should be plausible and well-distributed
      - correctAnswer should be the index (0-3) of the correct option
      - Include a brief explanation for each answer
      - Questions should be engaging and educational
      - Avoid overly technical jargon unless appropriate for the topic
      - Make sure the JSON is valid and properly formatted
      
      Topic: ${topic}
      Difficulty: ${difficulty}`;

      console.log('Sending quiz generation request to AI...');
      
      const response = await this.makeGeminiRequest(prompt);
      console.log('Received AI response, parsing JSON...');
      
      const parsedResponse = this.parseJsonResponse(response);
      console.log('Parsed response:', parsedResponse);
      
      if (!parsedResponse.questions || !Array.isArray(parsedResponse.questions)) {
        throw new Error('Invalid quiz format: missing questions array');
      }

      if (parsedResponse.questions.length !== 5) {
        console.warn(`Expected 5 questions, got ${parsedResponse.questions.length}`);
        // Don't throw error, just warn and continue with whatever questions we got
      }

      // Validate each question
      parsedResponse.questions.forEach((q: any, index: number) => {
        if (!q.question || !Array.isArray(q.options) || q.options.length !== 4 || 
            typeof q.correctAnswer !== 'number' || q.correctAnswer < 0 || q.correctAnswer > 3) {
          throw new Error(`Invalid question format at index ${index}: ${JSON.stringify(q)}`);
        }
      });

      const questions: Question[] = parsedResponse.questions.map((q: any, index: number) => ({
        id: index + 1,
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.explanation || ''
      }));

      const quiz: Quiz = {
        id: `ai_quiz_${Date.now()}`,
        topic,
        questions,
        createdAt: new Date()
      };

      console.log('AI Quiz generated successfully:', quiz);
      return quiz;
      
    } catch (error) {
      console.error('AI service failed, using fallback quiz:', error);
      
      // If AI fails, use fallback quiz
      console.log('Generating fallback quiz for topic:', topic);
      const fallbackQuiz = this.getFallbackQuiz(topic);
      console.log('Fallback quiz generated:', fallbackQuiz);
      
      return fallbackQuiz;
    }
  }

  static async generateFeedback(score: number, totalQuestions: number, topic: string): Promise<AIFeedback> {
    const percentage = Math.round((score / totalQuestions) * 100);
    
    const prompt = `Generate personalized feedback for a quiz result.
    
    Quiz Details:
    - Topic: ${topic}
    - Score: ${score}/${totalQuestions} (${percentage}%)
    
    IMPORTANT: Return ONLY a valid JSON object in this exact format (no additional text, no markdown, no code blocks):
    
    {
      "message": "Great job on your quiz performance!",
      "encouragement": "You demonstrated solid understanding of the topic.",
      "recommendations": [
        "Continue practicing similar topics",
        "Try more advanced questions next time"
      ]
    }
    
    Requirements:
    - Message should be encouraging and personalized based on the score
    - Encouragement should acknowledge their effort and highlight strengths
    - Recommendations should be 2-3 actionable suggestions for improvement or next steps
    - Tone should be positive and motivational regardless of score
    - For scores above 80%: Congratulate and suggest advanced topics
    - For scores 60-80%: Acknowledge good performance and suggest review of missed topics
    - For scores below 60%: Be encouraging and suggest focused study on the topic
    - Make it feel human and personal, not robotic`;

    try {
      const response = await this.makeGeminiRequest(prompt);
      const parsedResponse = this.parseJsonResponse(response);
      
      if (!parsedResponse.message || !parsedResponse.encouragement || !Array.isArray(parsedResponse.recommendations)) {
        throw new Error('Invalid feedback format');
      }

      return {
        message: parsedResponse.message,
        encouragement: parsedResponse.encouragement,
        recommendations: parsedResponse.recommendations
      };
    } catch (error) {
      console.error('Error generating feedback:', error);
      
      // Fallback feedback based on score
      return this.getFallbackFeedback(percentage, topic);
    }
  }

  private static getFallbackFeedback(percentage: number, topic: string): AIFeedback {
    if (percentage >= 80) {
      return {
        message: `Excellent work! You scored ${percentage}% on the ${topic} quiz.`,
        encouragement: "You have a strong understanding of this topic. Keep up the great work!",
        recommendations: [
          "Try a more advanced quiz on this topic",
          "Explore related subjects to broaden your knowledge",
          "Share your knowledge with others who might benefit"
        ]
      };
    } else if (percentage >= 60) {
      return {
        message: `Good job! You scored ${percentage}% on the ${topic} quiz.`,
        encouragement: "You're on the right track with solid foundational knowledge.",
        recommendations: [
          "Review the questions you missed to reinforce learning",
          "Practice similar quizzes to improve your score",
          "Focus on the areas where you need more clarity"
        ]
      };
    } else {
      return {
        message: `You scored ${percentage}% on the ${topic} quiz. Every learning journey has its steps!`,
        encouragement: "Don't be discouraged - this is a great opportunity to learn and grow.",
        recommendations: [
          "Take some time to study the topic more thoroughly",
          "Break down complex concepts into smaller, manageable parts",
          "Try the quiz again after reviewing the material"
        ]
      };
    }
  }

  static async testConnection(): Promise<boolean> {
    console.log('Testing Gemini API connection...');
    try {
      const response = await this.makeGeminiRequest("Respond with just the word 'SUCCESS' if you can read this message.");
      console.log('Connection test response:', response);
      const success = response.toLowerCase().includes('success');
      console.log('Connection test result:', success);
      return success;
    } catch (error) {
      console.error('AI Service connection test failed:', error);
      return false;
    }
  }
}