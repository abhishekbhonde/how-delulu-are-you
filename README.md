# 💘 How Delulu Are You? - AI-Powered Quiz

A fun, modern web app that uses **OpenRouter AI** to generate personalized quiz questions and hilarious results about how delusional you are in love! 😭💘

## ✨ Features

- 🤖 **AI-Generated Questions** - 10 unique, funny questions created by AI
- 🎯 **Interactive Quiz Flow** - Smooth, one-question-at-a-time experience
- 💫 **AI-Powered Results** - Personalized, Gen-Z style summaries
- 📊 **Progress Tracking** - Visual progress bar with percentage
- 📤 **Share Results** - Copy or share your delulu percentage
- 🎨 **Beautiful UI** - Pink & lavender gradient design with smooth animations
- 🔄 **Fallback Mode** - Works even if AI fails (uses pre-written questions)

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenRouter API key (free at [openrouter.ai](https://openrouter.ai))

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd how-delulu-are-you
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenRouter API key:
   ```env
   VITE_OPENROUTER_API_KEY=your_api_key_here
   ```
   
   Get your free API key at: https://openrouter.ai/keys

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
how-delulu-are-you/
├── src/
│   ├── components/
│   │   ├── IntroScreen.jsx      # Welcome screen
│   │   ├── QuestionCard.jsx     # Question display
│   │   ├── ProgressBar.jsx      # Progress indicator
│   │   └── ResultCard.jsx       # Final result display
│   ├── hooks/
│   │   └── useQuiz.js           # Quiz logic hook
│   ├── utils/
│   │   ├── openrouter.js        # OpenRouter API functions
│   │   └── questionsFallback.js # Fallback questions
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
└── README.md
```

## 🎮 How It Works

1. **Intro Screen** - User clicks "Start Quiz"
2. **Question Generation** - AI generates 10 questions (or uses fallback)
3. **Quiz Flow** - User answers questions one by one
4. **Score Calculation** - Each answer adds to total score (0-50)
5. **Result Generation** - AI creates personalized result based on score
6. **Result Display** - Shows percentage, AI text, and share options

## 🎨 Scoring System

Each question has 3 options:
- 🧠 **Sane** (0 points) - Realistic, grounded response
- 💫 **Mildly Delulu** (3 points) - Some delusion, but reasonable
- 🚩 **Chronically Delulu** (5 points) - Maximum delusion

**Total Score Range:** 0-50 points
**Percentage:** (score / 50) × 100

## 🔧 Configuration

### OpenRouter API

The app uses OpenRouter to access various AI models. You can modify the model in `src/utils/openrouter.js`:

```javascript
model: 'openai/gpt-3.5-turbo'  // Change to any model on OpenRouter
```

### Fallback Questions

If AI generation fails, the app uses pre-written questions from `src/utils/questionsFallback.js`. You can customize these questions or add more.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variable: `VITE_OPENROUTER_API_KEY`
4. Deploy!

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Add environment variable in Netlify dashboard

## 🎯 Customization

### Change Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  pink: { ... },
  lavender: { ... }
}
```

### Modify AI Prompts

Edit the prompts in `src/utils/openrouter.js` to change the tone or style of generated content.

### Add More Questions

Modify `fallbackQuestions` in `src/utils/questionsFallback.js` or adjust the AI prompt to generate more/fewer questions.

## 🐛 Troubleshooting

**API Key Error:**
- Make sure `.env` file exists in the root directory
- Verify `VITE_OPENROUTER_API_KEY` is set correctly
- Restart the dev server after adding the key

**Questions Not Loading:**
- Check browser console for errors
- App will automatically use fallback questions if AI fails
- Verify your OpenRouter API key has credits

**Build Errors:**
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (requires v18+)

## 📝 License

MIT License - Feel free to use this project for learning or building your own quiz app!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 💖 Credits

- Built with React + Vite + TailwindCSS
- Powered by OpenRouter AI
- Inspired by Buzzfeed-style personality quizzes

---

**Enjoy finding out how delulu you are! 😭💘**

# how-delulu-are-you
