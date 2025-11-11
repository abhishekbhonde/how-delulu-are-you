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

// Fallback result messages based on score ranges - FUNNY AND ROAST-LIKE WITH MORE CONTENT
export const getFallbackResult = (score) => {
  const percentage = Math.round((score / 50) * 100);
  
  if (percentage < 20) {
    return `You're ${percentage}% Delulu 🧠 — You're actually SANE! You keep it real and don't overthink every interaction. You probably read a text, reply, and move on with your life like a normal person. You don't screenshot messages, you don't analyze timestamps, and you definitely don't have a folder of their photos saved on your phone. Respect, but also... are you even human? 😂 Most people can't function this normally when they like someone. You're like a unicorn in the dating world - rare, beautiful, and probably too good for this delulu planet!`;
  } else if (percentage < 40) {
    return `You're ${percentage}% Delulu 💫 — You have some delulu moments, but you're mostly grounded. You might screenshot a text or two, but you haven't started planning the wedding yet. You've probably looked at their Instagram a few times (okay, maybe more than a few), and you might have analyzed an emoji or two. You're in the danger zone though, bestie. One more "hey" and you'll be naming your future pets! 😅💖 You're walking a fine line between sanity and full delulu mode. You're like a recovering delulu addict - you've got it under control, but one wrong move and you'll be back to planning your wedding after a single text!`;
  } else if (percentage < 60) {
    return `You're ${percentage}% Delulu 😅🤪 — You're definitely in the delulu zone! You've probably already imagined your first date, your Instagram couple photos, and how you'll tell your friends about them. You screenshot texts, analyze emojis like you're decoding ancient hieroglyphics, and have a whole story in your head. You're writing fanfiction about your own life, and honestly? We're here for it! 😂💘 You've probably already looked up their zodiac sign compatibility, checked if your Spotify playlists match, and you might have even googled their name to see if you have any mutual friends. You're one step away from creating a vision board of your future together. The delulu is real, but at least you're having fun!`;
  } else if (percentage < 80) {
    return `You're ${percentage}% Delulu 😭💘 — You're CHRONICALLY delulu, bestie! You've planned your wedding, named your kids, picked out matching couple costumes, and you've already decided which of their friends will be in your wedding party. You screenshot EVERYTHING, analyze timestamps like a detective solving a murder case, and have a PowerPoint ready for your friends explaining why this person is "the one." You've probably already looked up their entire family tree, checked their LinkedIn, and you know their mom's birthday. They haven't even asked you out yet, but you've already picked out retirement homes together and decided what you'll name your future dog! 😂💀 You're living in a whole different reality, and honestly? It's kind of impressive how detailed your delulu fantasies are!`;
  } else {
    return `You're ${percentage}% Delulu 🚩💀 — You're BEYOND delulu! You've written your vows, planned the honeymoon, created a joint Instagram account, and you're already arguing about what to name your future dog. You've analyzed their Spotify playlist to see if you're "compatible," you know their mom's birthday, their favorite childhood memory, and you've mentally moved in together. You screenshot EVERY single message, you have a folder of their photos organized by date, and you've probably already written your "how we met" story for your future wedding website. Bestie, they haven't even replied to your last message yet, but you're already planning your 50th wedding anniversary party, your kids' college funds, and your joint retirement plan! 😭😂💀 The delulu is STRONG with this one! You're not just delulu, you're running a whole delulu empire in your head. At this point, you should probably just propose to yourself because you've already planned the entire relationship!`;
  }
};

