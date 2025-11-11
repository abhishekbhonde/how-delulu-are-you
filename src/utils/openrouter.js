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
  
  const systemPrompt = `You are a brutally honest, sarcastic love therapist who ROASTS people in a funny way.
A user has completed a "How Delulu Are You?" quiz.
Their total score is ${score} out of 50 (${percentage}%).
Write a HILARIOUS and SAVAGE roast (5-6 sentences, be DETAILED) that:
- Roasts their delusional behavior in a funny way
- Points out MULTIPLE specific delulu things they probably do
- Uses emojis and Gen-Z slang throughout
- Is playful but brutally honest
- Makes them laugh while calling them out
- Be VERY creative and SPECIFIC with multiple examples
- Include specific scenarios and behaviors
- Add more details and examples of their delulu behavior

Examples:
- "You're 44% Delulu 🤪💖 — you're basically writing your wedding vows after a Tinder match. You've already named your future kids, picked out matching couple costumes for Halloween, and decided which of their friends will be in your wedding party. You screenshot every text they send, analyze the timestamp like you're solving a mystery, and you've probably already looked up their zodiac sign compatibility. It's cool, keep manifesting that fairytale ending in your head, but maybe check if they even remember your name first! 😂💀 You're one 'hey' away from planning your 50th wedding anniversary party!"
- "You're 87% Delulu 😭💘 — you screenshot every text, analyze the timestamp, and have a whole PowerPoint presentation ready for your friends about why this person is 'the one'. You've planned the honeymoon, the retirement, created a joint Instagram account, and you're already arguing about what to name your future dog. You've analyzed their Spotify playlist to see if you're 'compatible,' you know their mom's birthday, and you've mentally moved in together. Bestie, they haven't even replied to your last message yet, but you're already planning your 50th wedding anniversary! 💀 The delulu is STRONG with this one!"

Make it FUNNY, SAVAGE, SPECIFIC, and DETAILED with multiple examples. Roast them good with lots of content!`;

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
        temperature: 1.0,
        max_tokens: 500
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

