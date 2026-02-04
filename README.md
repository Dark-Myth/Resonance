# 🌟 Resonance - AI-Powered Growth Journal

A smart journaling app that measures intellectual and emotional growth using AI, transforming unstructured memories into a "Time-Traveler's Galaxy" of insights.

## ✨ Features

- **Value-Based Onboarding**: Select 3 core values that matter most to you
- **Distraction-Free Editor**: Clean writing interface with "Chameleon" selection tools
- **AI Judge**: Background AI agent that analyzes entries and assigns Resonance Scores (0-100%)
- **Galaxy Timeline**: Chronological visualization where entries are "stars" - brighter stars = higher resonance
- **Active Memory**: Chat with your past entries and get AI-synthesized insights with date citations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Firebase project (for production use)
- OpenAI API key (for AI features)

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Configuration

Edit `.env` and add your credentials:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_OPENAI_API_KEY=your_openai_api_key
```

### Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication > Anonymous sign-in
4. Create Firestore Database with these collections:
   - `users` - stores user profiles and core values
   - `entries` - stores journal entries with AI scores
5. Copy your config to `.env`

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

### Demo Mode

To see a pre-loaded demo with sample entries:

```
http://localhost:5173?demo=true
```

## 🎯 Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **AI**: OpenAI GPT-4o-mini
- **Date Handling**: date-fns

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   │   ├── ValueSelector.tsx
│   │   ├── JournalInput.tsx
│   │   ├── Timeline.tsx
│   │   └── ActiveMemory.tsx
│   ├── pages/
│   │   └── Home.tsx       # Main app orchestration
│   ├── services/
│   │   ├── ai.ts          # OpenAI integration
│   │   └── database.ts    # Firebase/Firestore operations
│   ├── config/
│   │   └── firebase.ts    # Firebase initialization
│   ├── data/
│   │   └── demoData.ts    # Demo mode data
│   └── types/
│       └── index.ts       # TypeScript interfaces
```

## 🎨 Key Features Explained

### The Judge (AI Scoring)

When you save an entry, the AI analyzes it against your core values and recent history:

```typescript
{
  "score": 85,
  "reasoning": "You prioritized 'Creativity' despite being tired...",
  "new_tags": ["Resilience", "Sketching"]
}
```

### The Synthesizer (Active Memory)

Ask questions about your journey and get cited answers:

```
Query: "How have I grown this week?"
Response: "You felt most anxious on [Feb 3] but showed resilience on [Feb 4]..."
```

### Galaxy Visualization

- **Opacity** = Resonance Score / 100
- **Size** = Entry length
- **Color** = Gradient from purple to pink

## 🏆 Hackathon Pitch Points

1. **Functionality**: Instant save → AI score → UI update loop
2. **Real-World Relevance**: Burnout prevention through value alignment tracking
3. **LLM Innovation**: Footnote architecture proves grounded AI responses
4. **Goal Alignment**: Visual progress tracking shows growth over time

## 🔧 Development Notes

- AI calls run client-side for hackathon demo (move to serverless functions for production)
- Anonymous auth enabled for quick onboarding
- Demo mode (`?demo=true`) shows pre-loaded perfect profile
- Chameleon toolbar appears on text selection

## 📝 Future Enhancements

- Media upload (drawings, voice notes)
- Constellation view (clustering related entries)
- Export to PDF with visualizations
- Social features (shared growth journeys)
- Mobile app (React Native)

## 📄 License

MIT - Built for hackathon demonstration

## 🙏 Acknowledgments

Built with inspiration from journaling therapy research and the belief that AI should help us understand ourselves, not judge us.

---

**Demo**: `http://localhost:5173?demo=true`  
**Questions**: Check the Active Memory feature for insights!
