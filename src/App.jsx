import { useState } from 'react';
import { useQuiz } from './hooks/useQuiz';
import IntroScreen from './components/IntroScreen';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const {
    questions,
    currentQuestion,
    currentIndex,
    score,
    isLoading,
    result,
    isGeneratingResult,
    progress,
    isComplete,
    handleAnswer,
    resetQuiz
  } = useQuiz();

  const handleStart = () => {
    setHasStarted(true);
  };

  const handleRetake = () => {
    setHasStarted(false);
    resetQuiz();
  };

  // Show intro screen
  if (!hasStarted) {
    return <IntroScreen onStart={handleStart} />;
  }

  // Show loading while questions are being generated
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
        <div className="max-w-2xl w-full text-center space-y-6">
          <div className="flex justify-center gap-2">
            <span className="animate-spin text-5xl sm:text-6xl md:text-7xl">💫</span>
            <span className="animate-heartbeat text-5xl sm:text-6xl md:text-7xl">💕</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            Generating your romantic quiz...
          </h2>
          <p className="text-base sm:text-lg text-gray-600">AI is creating personalized questions for you! 💖</p>
          <div className="flex justify-center gap-2 mt-4">
            <span className="animate-sparkle text-2xl">✨</span>
            <span className="animate-sparkle text-2xl" style={{ animationDelay: '0.5s' }}>💖</span>
            <span className="animate-sparkle text-2xl" style={{ animationDelay: '1s' }}>✨</span>
          </div>
        </div>
      </div>
    );
  }

  // Show result screen
  if (isComplete && result) {
    return (
      <ResultCard
        result={result}
        onRetake={handleRetake}
        isGenerating={isGeneratingResult}
      />
    );
  }

  // Show question screen
  return (
    <QuestionCard
      question={currentQuestion}
      currentIndex={currentIndex}
      totalQuestions={questions.length}
      onAnswer={handleAnswer}
      isLoading={isGeneratingResult}
    />
  );
}

export default App;

