const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

/**
 * Generate quiz questions using OpenRouter AI
 */
export const generateQuestions = async () => {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key not found. Please set VITE_OPENROUTER_API_KEY in your .env file.');
  }

  const systemPrompt = `You are a witty quiz generator.
Create 10 fun and sarcastic multiple-choice questions for a quiz called "How Delulu Are You?".
Each question should be short (max 15 words) and related to dating, crushes, or romantic delusion.
Each question must have exactly 3 options:
1️⃣ Sane 🧠 (score: 0)
2️⃣ Mildly Delulu 💫 (score: 3)
3️⃣ Chronically Delulu 🚩 (score: 5)
Return the result as a JSON array like:
[
  { "id": 1, "question": "...", "options": [ { "text": "...", "score": 0 }, { "text": "...", "score": 3 }, { "text": "...", "score": 5 } ] }
]
Keep the tone playful, Gen-Z, and meme-style.
Return ONLY valid JSON, no markdown formatting or code blocks.`;

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'How Delulu Are You? Quiz'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: 'Generate 10 questions now.' }
        ],
        temperature: 0.9,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content.trim();
    
    // Remove markdown code blocks if present
    const jsonContent = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    
    const questions = JSON.parse(jsonContent);
    
    // Validate structure
    if (!Array.isArray(questions) || questions.length !== 10) {
      throw new Error('Invalid question format from AI');
    }
    
    return questions;
  } catch (error) {
    console.error('Error generating questions:', error);
    throw error;
  }
};

/**
 * Generate personalized result based on user's score
 */
export const generateResult = async (score) => {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key not found.');
  }

  const percentage = Math.round((score / 50) * 100);
  
  const systemPrompt = `You are a sarcastic love therapist.
A user has completed a "How Delulu Are You?" quiz.
Their total score is ${score} out of 50 (${percentage}%).
Write a short, funny summary (2-3 sentences max) describing how delusional they are.
Be creative, use emojis, and sound playful and Gen-Z style.
Example format: "You're 87% Delulu 😭💘 — you already planned your honeymoon after a single text. Keep dreaming, bestie!"`;

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'How Delulu Are You? Quiz'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Generate the result for score ${score}.` }
        ],
        temperature: 0.9,
        max_tokens: 200
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error generating result:', error);
    throw error;
  }
};

