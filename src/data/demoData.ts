import type { JournalEntry } from '../types';

export const DEMO_USER_ID = 'demo-user-12345';

export const DEMO_USER = {
  uid: DEMO_USER_ID,
  email: 'demo@resonance.app',
  core_values: ['Creativity', 'Growth', 'Kindness'],
  emergent_tags: ['Writing', 'Meditation', 'Learning', 'Relationships'],
  createdAt: new Date('2026-01-15')
};

export const DEMO_ENTRIES: Omit<JournalEntry, 'id'>[] = [
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-02-04T09:30:00'),
    content_text: `Had a breakthrough with the hackathon project today. Instead of forcing the design, I took a step back and let the ideas flow naturally. Spent two hours sketching different UI concepts, and suddenly everything clicked. The "galaxy" metaphor isn't just visual—it represents how our memories orbit around our values. This feels right.

Also made time to help a teammate debug their API integration. It delayed my own work, but seeing their relief made it worth it.`,
    resonance_score: 92,
    resonance_reasoning: "Strong alignment with all three values: Creative problem-solving through sketching, Growth mindset by taking a break to gain perspective, and Kindness by prioritizing helping others despite time pressure.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-02-03T14:20:00'),
    content_text: `Feeling frustrated with the code today. Spent 3 hours on a bug that turned out to be a typo. The temptation to give up was real, but I reminded myself that this is exactly the kind of challenge that makes me better.

Took a meditation break at lunch. 15 minutes of breathing helped me realize I've been too hard on myself. Progress isn't always visible in the moment.`,
    resonance_score: 78,
    resonance_reasoning: "Demonstrated Growth through perseverance and self-reflection. The meditation practice shows self-Kindness. Could have scored higher with more creative problem-solving approaches.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-02-02T19:45:00'),
    content_text: `Late night coding session. Built the timeline visualization and it's actually beautiful. The way the stars pulse with different opacity based on resonance scores—it's exactly what I imagined.

My partner brought me coffee without asking. Small gesture, huge impact. Reminded me to check in with her more often. She's been patient with my hackathon obsession.`,
    resonance_score: 85,
    resonance_reasoning: "High Creativity evident in the visualization work. Shows Growing awareness of relationship balance. Kindness recognized but could be more actively practiced.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-02-01T11:00:00'),
    content_text: `Started learning about AI prompt engineering for the "Judge" feature. Fascinating how small wording changes dramatically affect outputs. Spent the morning reading research papers and experimenting.

The key insight: the AI should be empathetic, not judgmental. Changed "evaluate" to "understand" in the system prompt and responses became much more nurturing.`,
    resonance_score: 88,
    resonance_reasoning: "Excellent Growth through dedicated learning. Creative application of research to improve user experience. The empathetic approach aligns with Kindness values.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-01-31T16:30:00'),
    content_text: `Team meeting today. Shared my Resonance concept and got mixed reactions. Some loved it, others thought it was too abstract. Instead of getting defensive, I asked questions to understand their concerns.

Realized I need to make the value proposition clearer: it's not just a journal, it's a growth tracker. Updated my pitch to focus on burnout prevention rather than just "cool AI features."`,
    resonance_score: 82,
    resonance_reasoning: "Strong Growth mindset by receiving feedback openly. Kindness in seeking to understand others. Creative reframing of the pitch shows adaptive thinking.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-01-30T08:15:00'),
    content_text: `Morning pages before work. Just stream of consciousness. Realized I've been avoiding difficult conversations with my manager about workload. It's easier to just grind through, but that's not sustainable.

Need to practice the Kindness I preach—starting with myself. Going to schedule a 1:1 for next week.`,
    resonance_score: 75,
    resonance_reasoning: "Good self-awareness and Growth in recognizing patterns. Strong self-Kindness realization. Score reflects intention over action—will be interesting to see follow-through.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-01-28T20:00:00'),
    content_text: `Watched a documentary about journaling as therapy. The science is solid—writing helps process emotions, improves memory, reduces stress. But most apps treat it like a task list or metrics dashboard.

That's the gap Resonance fills. It's not about productivity porn, it's about understanding yourself. The AI isn't there to judge, it's there to reflect patterns back to you. This could actually help people.`,
    resonance_score: 90,
    resonance_reasoning: "Exceptional Creativity in identifying market gap and solution design. Growth through research and learning. The helper mindset demonstrates core Kindness alignment.",
    media_cards: []
  },
  {
    uid: DEMO_USER_ID,
    timestamp: new Date('2026-01-25T13:45:00'),
    content_text: `Coffee chat with an old friend who's burning out at work. They said, "I don't even remember who I am anymore outside of my job." That hit hard.

Spent the afternoon thinking about how to measure what really matters. Not productivity, not output—but alignment with your values. That's when the Resonance Score idea crystallized. What if your journal could show you when you're living authentically vs. just going through motions?`,
    resonance_score: 94,
    resonance_reasoning: "Peak alignment across all values. Kindness in being present for friend, Growth in deep reflection, and breakthrough Creativity in conceptualizing the core product feature. This is the origin story.",
    media_cards: []
  }
];
