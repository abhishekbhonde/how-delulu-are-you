import { useState, useEffect } from 'react';
import { generateQuestions, generateResult } from '../utils/openrouter';
import { fallbackQuestions, getFallbackResult } from '../utils/questionsFallback';

export const useQuiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [isGeneratingResult, setIsGeneratingResult] = useState(false);

  // Load questions on mount
  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Try to generate questions from AI
      const aiQuestions = await generateQuestions();
      setQuestions(aiQuestions);
    } catch (err) {
      console.warn('AI generation failed, using fallback questions:', err);
      // Use fallback questions if AI fails
      setQuestions(fallbackQuestions);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (option) => {
    const newScore = score + option.score;
    const newAnswers = [...answers, {
      questionId: questions[currentIndex].id,
      option: option.text,
      score: option.score
    }];

    setScore(newScore);
    setAnswers(newAnswers);

    // Move to next question or finish quiz
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Quiz complete, generate result
      finishQuiz(newScore);
    }
  };

  const finishQuiz = async (finalScore) => {
    setIsGeneratingResult(true);
    
    try {
      // Try to generate AI result
      const aiResult = await generateResult(finalScore);
      setResult({
        score: finalScore,
        percentage: Math.round((finalScore / 50) * 100),
        text: aiResult
      });
    } catch (err) {
      console.warn('AI result generation failed, using fallback:', err);
      // Use fallback result
      setResult({
        score: finalScore,
        percentage: Math.round((finalScore / 50) * 100),
        text: getFallbackResult(finalScore)
      });
    } finally {
      setIsGeneratingResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setAnswers([]);
    setResult(null);
    setError(null);
    loadQuestions();
  };

  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const isComplete = result !== null;

  return {
    questions,
    currentQuestion,
    currentIndex,
    score,
    answers,
    isLoading,
    error,
    result,
    isGeneratingResult,
    progress,
    isComplete,
    handleAnswer,
    resetQuiz
  };
};

