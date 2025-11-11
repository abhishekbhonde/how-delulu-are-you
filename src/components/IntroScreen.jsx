const IntroScreen = ({ onStart }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative z-10">
      {/* Floating hearts decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <span className="floating-heart" style={{ top: '10%' }}>💕</span>
        <span className="floating-heart" style={{ top: '20%' }}>💖</span>
        <span className="floating-heart" style={{ top: '30%' }}>💗</span>
        <span className="floating-heart" style={{ top: '40%' }}>💝</span>
        <span className="floating-heart" style={{ top: '50%' }}>💘</span>
        <span className="floating-heart" style={{ top: '60%' }}>💞</span>
        <span className="floating-heart" style={{ top: '70%' }}>💓</span>
        <span className="floating-heart" style={{ top: '80%' }}>💟</span>
      </div>

      <div className="max-w-2xl w-full text-center space-y-6 sm:space-y-8 animate-fade-in relative z-10">
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
            <span className="text-3xl sm:text-4xl animate-heartbeat">💘</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              How Delulu Are You?
            </h1>
            <span className="text-3xl sm:text-4xl animate-heartbeat">💘</span>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 font-medium px-2">
            Find out how delusional you are in love 😭💕
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl space-y-6 border-2 border-pink-200/50">
          <div className="space-y-4 sm:space-y-5 text-left">
            <div className="flex items-start gap-3 sm:gap-4">
              <span className="text-2xl sm:text-3xl flex-shrink-0">💕</span>
              <div>
                <h3 className="font-semibold text-gray-800 text-base sm:text-lg">10 Romantic Questions</h3>
                <p className="text-gray-600 text-sm sm:text-base">Answer honestly (or don't, we won't judge) 💖</p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <span className="text-2xl sm:text-3xl flex-shrink-0">✨</span>
              <div>
                <h3 className="font-semibold text-gray-800 text-base sm:text-lg">AI-Powered Results</h3>
                <p className="text-gray-600 text-sm sm:text-base">Get a personalized, hilarious summary</p>
              </div>
            </div>
            <div className="flex items-start gap-3 sm:gap-4">
              <span className="text-2xl sm:text-3xl flex-shrink-0">💫</span>
              <div>
                <h3 className="font-semibold text-gray-800 text-base sm:text-lg">100% Anonymous</h3>
                <p className="text-gray-600 text-sm sm:text-base">No signup, no tracking, just romantic vibes</p>
              </div>
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-pink-500 via-pink-400 to-lavender-500 text-white font-bold py-4 sm:py-5 px-6 sm:px-8 rounded-2xl text-base sm:text-lg md:text-xl romantic-glow romantic-glow-hover transform transition-all duration-300 active:scale-95 touch-manipulation"
          >
            <span className="flex items-center justify-center gap-2">
              <span>Start Quiz</span>
              <span className="text-xl sm:text-2xl animate-float">💕</span>
            </span>
          </button>
        </div>

        <p className="text-xs sm:text-sm text-pink-600 font-medium flex items-center justify-center gap-2 flex-wrap">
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

export default IntroScreen;

