import { useRef } from 'react';
import ShareButtons from './ShareButtons';

const ResultCard = ({ result, onRetake, isGenerating }) => {
  const resultCardRef = useRef(null);

  const getDeluluEmoji = (percentage) => {
    if (percentage < 20) return '🧠';
    if (percentage < 40) return '💫';
    if (percentage < 60) return '😅';
    if (percentage < 80) return '😭💘';
    return '🚩💀';
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
        <div className="max-w-2xl w-full text-center space-y-6">
          <div className="animate-spin text-5xl sm:text-6xl md:text-7xl">💫</div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            Generating your delulu result...
          </h2>
          <p className="text-base sm:text-lg text-gray-600">AI is analyzing your romantic answers... 💕</p>
          <div className="flex justify-center gap-2 mt-4">
            <span className="animate-sparkle text-2xl">✨</span>
            <span className="animate-sparkle text-2xl" style={{ animationDelay: '0.5s' }}>💖</span>
            <span className="animate-sparkle text-2xl" style={{ animationDelay: '1s' }}>✨</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="floating-heart" style={{ top: '10%' }}>💕</span>
        <span className="floating-heart" style={{ top: '20%' }}>💖</span>
        <span className="floating-heart" style={{ top: '30%' }}>💗</span>
        <span className="floating-heart" style={{ top: '70%' }}>💝</span>
        <span className="floating-heart" style={{ top: '80%' }}>💘</span>
        <span className="floating-heart" style={{ top: '90%' }}>💞</span>
      </div>

      <div className="max-w-2xl w-full space-y-4 sm:space-y-6 animate-fade-in relative z-10">
        {/* Result Card */}
        <div 
          ref={resultCardRef}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl space-y-6 sm:space-y-8 text-center border-2 border-pink-200/50"
        >
          {/* Delulu Meter */}
          <div className="space-y-3 sm:space-y-4">
            <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl animate-heartbeat">
              {getDeluluEmoji(result.percentage)}
            </div>
            <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gradient">
              {result.percentage}%
            </div>
            <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700 flex items-center justify-center gap-2">
              <span>Delulu</span>
              <span className="animate-float">💘</span>
            </div>
          </div>

          {/* Progress Bar Visualization */}
          <div className="space-y-2 px-2">
            <div className="w-full bg-gray-200/50 rounded-full h-6 sm:h-8 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-pink-500 via-pink-400 to-lavender-500 h-full rounded-full transition-all duration-1000 ease-out relative flex items-center justify-end pr-2 sm:pr-3"
                style={{ width: `${result.percentage}%` }}
              >
                {result.percentage > 10 && (
                  <span className="text-white text-sm sm:text-base font-bold animate-float">💘</span>
                )}
              </div>
            </div>
          </div>

          {/* AI Generated Result Text */}
          <div className="bg-gradient-to-r from-pink-50 via-pink-50/50 to-lavender-50 rounded-2xl p-5 sm:p-6 md:p-8 border-2 border-pink-200 shadow-inner">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-800 leading-relaxed">
              {result.text}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
            <button
              onClick={onRetake}
              className="flex-1 bg-white border-2 border-pink-300 text-pink-600 font-bold py-4 sm:py-5 px-6 sm:px-8 rounded-2xl text-base sm:text-lg hover:bg-pink-50 active:bg-pink-100 transform transition-all duration-300 active:scale-95 touch-manipulation"
            >
              <span className="flex items-center justify-center gap-2">
                <span>🔁 Retake Quiz</span>
                <span className="text-xl">💕</span>
              </span>
            </button>
          </div>
        </div>

        {/* Share Buttons Section */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-pink-200/50">
          <ShareButtons result={result} resultCardRef={resultCardRef} />
        </div>

        <div className="space-y-3">
          <p className="text-center text-xs sm:text-sm text-pink-600 font-medium flex items-center justify-center gap-2 flex-wrap">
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
    </div>
  );
};

export default ResultCard;

