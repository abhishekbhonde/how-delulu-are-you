const ProgressBar = ({ progress }) => {
  return (
    <div className="w-full bg-gray-200/50 rounded-full h-3 sm:h-4 overflow-hidden shadow-inner">
      <div
        className="bg-gradient-to-r from-pink-500 via-pink-400 to-lavender-500 h-full rounded-full transition-all duration-500 ease-out relative"
        style={{ width: `${progress}%` }}
      >
        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 text-white text-xs sm:text-sm font-bold pr-2">
          {progress >= 10 && '💕'}
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;

