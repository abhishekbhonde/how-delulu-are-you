import ProgressBar from './ProgressBar';

const QuestionCard = ({ question, currentIndex, totalQuestions, onAnswer, isLoading }) => {
  if (!question) return null;

  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="floating-heart" style={{ top: '15%' }}>💕</span>
        <span className="floating-heart" style={{ top: '75%' }}>💖</span>
      </div>

      <div className="max-w-2xl w-full space-y-4 sm:space-y-6 animate-fade-in relative z-10">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs sm:text-sm text-gray-600 px-1">
            <span className="flex items-center gap-1">
              <span>💘</span>
              <span>Question {currentIndex + 1} of {totalQuestions}</span>
            </span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Question Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl space-y-6 sm:space-y-8 border-2 border-pink-200/50">
          <div className="text-center space-y-3">
            <div className="text-3xl sm:text-4xl animate-float">💕</div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 leading-tight px-2">
              {question.question}
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {question.options.map((option, index) => {
              const emoji = index === 0 ? '🧠' : index === 1 ? '💫' : '💘';
              const label = index === 0 ? 'Sane' : index === 1 ? 'Mildly Delulu' : 'Chronically Delulu';
              
              return (
                <button
                  key={index}
                  onClick={() => onAnswer(option)}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-pink-50 via-pink-50/50 to-lavender-50 hover:from-pink-100 hover:via-pink-100/50 hover:to-lavender-100 active:from-pink-200 active:to-lavender-200 border-2 border-pink-200 hover:border-pink-400 active:border-pink-500 rounded-2xl p-4 sm:p-5 md:p-6 text-left transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-2xl sm:text-3xl md:text-4xl flex-shrink-0">{emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-700 mb-1 text-sm sm:text-base md:text-lg">{label}</div>
                      <div className="text-gray-600 text-sm sm:text-base leading-relaxed">{option.text}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs sm:text-sm text-pink-600 font-medium flex items-center justify-center gap-2 flex-wrap pt-2">
          <span className="animate-heartbeat">💕</span>
          <span>Made by</span>
          <span className="font-bold text-pink-700">Abhishek Bhonde</span>
          <span>with</span>
          <span className="animate-heartbeat">💘</span>
          <span>love</span>
          <span className="animate-heartbeat">💘</span>
          <span className="text-xs">(and probably too much delulu energy)</span>
          <span className="animate-sparkle">✨</span>
        </p>
      </div>
    </div>
  );
};

export default QuestionCard;

