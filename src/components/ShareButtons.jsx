import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

const ShareButtons = ({ result, resultCardRef }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const shareText = `I'm ${result.percentage}% Delulu! 😭💘\n\n${result.text}\n\nTake the quiz and find out how delulu YOU are! 💕\n\n${window.location.href}`;

  const funnyShareTexts = {
    whatsapp: `OMG BESTIE! 😭💘💕\n\nI just found out I'm ${result.percentage}% DELULU and I'm SCREAMING! 😂\n\n${result.text}\n\nYou HAVE to take this quiz right now! It's so accurate it's scary and hilarious at the same time! 😭💖\n\nLet me know your delulu level, I need to know if you're as delusional as me! 😂💕\n\n${window.location.href}`,
    twitter: `Just discovered I'm ${result.percentage}% delulu and honestly? I'm not even surprised 😭💘\n\n${result.text}\n\nTake this quiz and find out your delulu level! It's hilarious and way too accurate! 😂💕\n\n${window.location.href}\n\n#DeluluQuiz #HowDeluluAreYou #DeluluCheck 💕✨`,
    facebook: `I'm ${result.percentage}% Delulu and I'm not even mad about it! 😂💘\n\n${result.text}\n\nTake this hilarious and romantic quiz to find out your delulu level! It's so fun and the results are spot on! 💕✨\n\nShare your results and let's see who's the most delulu! 😭💖\n\n${window.location.href}`,
    copy: `I'm ${result.percentage}% Delulu! 😭💘\n\n${result.text}\n\nTake the quiz and find out your delulu level! It's hilarious! 💕✨\n\n${window.location.href}`
  };

  const captureScreenshot = async () => {
    if (!resultCardRef.current) return null;
    
    try {
      setIsSharing(true);
      const canvas = await html2canvas(resultCardRef.current, {
        backgroundColor: '#fdf2f8',
        scale: 2,
        logging: false,
        useCORS: true
      });
      return canvas.toDataURL('image/png');
    } catch (error) {
      console.error('Error capturing screenshot:', error);
      return null;
    } finally {
      setIsSharing(false);
    }
  };

  const shareToWhatsApp = async () => {
    const screenshot = await captureScreenshot();
    const text = encodeURIComponent(funnyShareTexts.whatsapp);
    
    if (screenshot) {
      // Try to share with image
      try {
        const blob = await (await fetch(screenshot)).blob();
        const file = new File([blob], 'delulu-result.png', { type: 'image/png' });
        
        if (navigator.share && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            text: funnyShareTexts.whatsapp,
            title: 'My Delulu Result! 💘'
          });
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
          return;
        }
      } catch (err) {
        console.log('Share API failed, using link');
      }
    }
    
    // Fallback to WhatsApp web
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const shareToTwitter = async () => {
    const screenshot = await captureScreenshot();
    const text = encodeURIComponent(funnyShareTexts.twitter);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const shareToFacebook = async () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodeURIComponent(funnyShareTexts.facebook)}`, '_blank');
  };

  const copyToClipboard = async () => {
    try {
      const screenshot = await captureScreenshot();
      
      if (screenshot && navigator.clipboard && navigator.clipboard.write) {
        // Try to copy image
        try {
          const blob = await (await fetch(screenshot)).blob();
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          setShareSuccess(true);
          setTimeout(() => setShareSuccess(false), 3000);
          return;
        } catch (err) {
          // Fallback to text
        }
      }
      
      // Fallback to text copy
      await navigator.clipboard.writeText(funnyShareTexts.copy);
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const downloadScreenshot = async () => {
    const screenshot = await captureScreenshot();
    if (screenshot) {
      const link = document.createElement('a');
      link.download = `delulu-result-${result.percentage}percent.png`;
      link.href = screenshot;
      link.click();
    }
  };

  return (
    <div className="space-y-4">
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-2xl sm:text-3xl animate-heartbeat">💕</span>
          <h3 className="text-lg sm:text-xl font-bold text-gradient">Share Your Delulu Level!</h3>
          <span className="text-2xl sm:text-3xl animate-heartbeat">💕</span>
        </div>
        <p className="text-sm sm:text-base text-gray-700 font-medium flex items-center justify-center gap-2 flex-wrap">
          <span>Flex on your friends and show them how delulu you are!</span>
          <span className="animate-sparkle">✨</span>
          <span className="text-xs sm:text-sm text-pink-600">(They'll be jealous, trust us 😂💘)</span>
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* WhatsApp */}
        <button
          onClick={shareToWhatsApp}
          disabled={isSharing}
          className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-4 px-4 rounded-2xl transform transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 touch-manipulation"
        >
          <span className="text-2xl sm:text-3xl">💬</span>
          <span className="text-xs sm:text-sm">WhatsApp</span>
        </button>

        {/* Twitter */}
        <button
          onClick={shareToTwitter}
          disabled={isSharing}
          className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-semibold py-4 px-4 rounded-2xl transform transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 touch-manipulation"
        >
          <span className="text-2xl sm:text-3xl">🐦</span>
          <span className="text-xs sm:text-sm">Twitter</span>
        </button>

        {/* Facebook */}
        <button
          onClick={shareToFacebook}
          disabled={isSharing}
          className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-4 rounded-2xl transform transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 touch-manipulation"
        >
          <span className="text-2xl sm:text-3xl">👥</span>
          <span className="text-xs sm:text-sm">Facebook</span>
        </button>

        {/* Copy/Download */}
        <button
          onClick={copyToClipboard}
          disabled={isSharing}
          className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-pink-500 to-lavender-500 hover:from-pink-600 hover:to-lavender-600 text-white font-semibold py-4 px-4 rounded-2xl transform transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 touch-manipulation"
        >
          {shareSuccess ? (
            <>
              <span className="text-2xl sm:text-3xl">✅</span>
              <span className="text-xs sm:text-sm">Copied!</span>
            </>
          ) : (
            <>
              <span className="text-2xl sm:text-3xl">📋</span>
              <span className="text-xs sm:text-sm">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Download Screenshot Button */}
      <button
        onClick={downloadScreenshot}
        disabled={isSharing}
        className="w-full bg-gradient-to-r from-pink-400 to-lavender-400 hover:from-pink-500 hover:to-lavender-500 text-white font-bold py-3 sm:py-4 px-6 rounded-2xl text-sm sm:text-base transform transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl disabled:opacity-50 touch-manipulation flex items-center justify-center gap-2"
      >
        {isSharing ? (
          <>
            <span className="animate-spin">💫</span>
            <span>Creating screenshot...</span>
          </>
        ) : (
          <>
            <span>📸</span>
            <span>Download Screenshot</span>
            <span className="animate-sparkle">✨</span>
          </>
        )}
      </button>

      {shareSuccess && (
        <div className="text-center space-y-1 animate-fade-in">
          <p className="text-sm sm:text-base text-green-600 font-bold flex items-center justify-center gap-2">
            <span className="text-xl animate-heartbeat">✅</span>
            <span>Shared successfully!</span>
            <span className="text-xl animate-heartbeat">💕</span>
          </p>
          <p className="text-xs sm:text-sm text-pink-600">
            Your friends are about to see how delulu you are! 😂💘 Get ready for the reactions! 🎉
          </p>
        </div>
      )}
    </div>
  );
};

export default ShareButtons;

