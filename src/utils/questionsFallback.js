// Fallback questions if AI generation fails
export const fallbackQuestions = [
  {
    id: 1,
    question: "They viewed your story 3 times. You think:",
    options: [
      { text: "They're just bored", score: 0 },
      { text: "They're thinking about me", score: 3 },
      { text: "They're in love with me", score: 5 }
    ]
  },
  {
    id: 2,
    question: "They replied 'k' to your text. Your reaction:",
    options: [
      { text: "They're busy, no big deal", score: 0 },
      { text: "Maybe they're playing hard to get?", score: 3 },
      { text: "They're definitely mad at me, I need to fix this", score: 5 }
    ]
  },
  {
    id: 3,
    question: "You matched on a dating app. You've already:",
    options: [
      { text: "Sent a simple 'hey'", score: 0 },
      { text: "Checked their Instagram and liked 3 old posts", score: 3 },
      { text: "Planned your wedding and named your future kids", score: 5 }
    ]
  },
  {
    id: 4,
    question: "They followed you back. This means:",
    options: [
      { text: "They followed me back, cool", score: 0 },
      { text: "They're interested in my content", score: 3 },
      { text: "This is basically a proposal", score: 5 }
    ]
  },
  {
    id: 5,
    question: "They haven't texted in 2 hours. You:",
    options: [
      { text: "They're probably busy, I'll wait", score: 0 },
      { text: "Maybe I should double-text? Just to check", score: 3 },
      { text: "They're ghosting me, I need to send 5 more texts", score: 5 }
    ]
  },
  {
    id: 6,
    question: "They liked your photo from 6 months ago. You:",
    options: [
      { text: "Nice, they're catching up on my feed", score: 0 },
      { text: "They're definitely stalking me (in a good way)", score: 3 },
      { text: "They're sending me a secret message through likes", score: 5 }
    ]
  },
  {
    id: 7,
    question: "You see them talking to someone else. You think:",
    options: [
      { text: "They have other friends, that's normal", score: 0 },
      { text: "Maybe they're trying to make me jealous?", score: 3 },
      { text: "They're cheating on me (we're not even dating)", score: 5 }
    ]
  },
  {
    id: 8,
    question: "They used a heart emoji. This is:",
    options: [
      { text: "Just a friendly emoji", score: 0 },
      { text: "They're flirting with me", score: 3 },
      { text: "They're confessing their undying love", score: 5 }
    ]
  },
  {
    id: 9,
    question: "You've been talking for a week. You've already:",
    options: [
      { text: "Had some nice conversations", score: 0 },
      { text: "Screenshot all their messages and showed your friends", score: 3 },
      { text: "Booked a venue for your future wedding", score: 5 }
    ]
  },
  {
    id: 10,
    question: "They said 'goodnight'. You interpret this as:",
    options: [
      { text: "They're going to sleep, goodnight", score: 0 },
      { text: "They're thinking about me before bed", score: 3 },
      { text: "They're dreaming about our future together", score: 5 }
    ]
  }
];

// Fallback result messages based on score ranges
export const getFallbackResult = (score) => {
  const percentage = Math.round((score / 50) * 100);
  
  if (percentage < 20) {
    return `You're ${percentage}% Delulu 🧠 — You're actually sane! You keep it real and don't overthink every interaction. Respect.`;
  } else if (percentage < 40) {
    return `You're ${percentage}% Delulu 💫 — You have some delulu moments, but you're mostly grounded. A healthy balance of hope and reality!`;
  } else if (percentage < 60) {
    return `You're ${percentage}% Delulu 😅 — You're definitely in the delulu zone. You've probably already imagined your first date after one text. Stay strong!`;
  } else if (percentage < 80) {
    return `You're ${percentage}% Delulu 😭💘 — You're chronically delulu, bestie. You've planned your wedding, named your kids, and picked out matching outfits. We love the confidence!`;
  } else {
    return `You're ${percentage}% Delulu 🚩💀 — You're beyond delulu. You've already written your vows, planned the honeymoon, and picked out retirement homes together. Keep dreaming, hopeless romantic!`;
  }
};

