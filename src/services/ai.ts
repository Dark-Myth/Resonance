import { getGenerativeModel } from 'firebase/ai';
import { vertexAI } from '../config/firebase';
import type { AIJudgeResponse } from '../types';

// Initialize Model
// Vertex AI automatically uses the Firebase Auth credentials
const model = getGenerativeModel(vertexAI, { model: "gemini-2.5-flash" });

export const judgeEntry = async (
  entryText: string,
  coreValues: string[],
  recentEntries: { content: string; date: string }[]
): Promise<AIJudgeResponse> => {
  const systemPrompt = `You are an empathetic Growth Coach analyzing journal entries.`;

  const userPrompt = `
User Values: ${coreValues.join(', ')}
Recent History: ${recentEntries.map(e => `[${e.date}]: ${e.content.substring(0, 200)}`).join('\n')}

Current Entry:
${entryText}

Task: Analyze this entry for alignment with the user's core values. Prioritize intention over just action. Check for avoidance patterns or growth opportunities.

Respond ONLY with valid JSON in this exact format:
{
  "score": 85,
  "reasoning": "You prioritized 'Creativity' despite being tired, showing resilience.",
  "new_tags": ["Resilience", "Sketching"]
}
`;

  try {
    const result = await model.generateContent(systemPrompt + "\n\n" + userPrompt);
    const responseText = result.response.text();

    // Clean up markdown code blocks if present
    const cleanText = responseText.replace(/```json\n?|\n?```/g, '').trim();

    try {
      return JSON.parse(cleanText) as AIJudgeResponse;
    } catch (e) {
      console.warn("JSON parse failed, returning raw text as reasoning");
      return {
        score: 70,
        reasoning: cleanText.substring(0, 500),
        new_tags: []
      };
    }
  } catch (error: any) {
    console.error('AI Judge error:', error);

    let errorMessage = 'AI Analysis Failed';
    // Vertex AI errors look slightly different but usually contain '403' or permission denied if API is not enabled
    if (error.message.includes('permission-denied') || error.message.includes('403')) {
      errorMessage = 'Vertex AI API not enabled. Please enable it in Firebase Console.';
    } else {
      errorMessage = `AI Error: ${error.message}`;
    }

    return {
      score: 0,
      reasoning: errorMessage,
      new_tags: []
    };
  }
};

export const synthesizeMemories = async (
  query: string,
  relevantEntries: { content: string; date: string }[]
): Promise<string> => {
  const systemPrompt = `You are a pattern-recognition engine analyzing journal entries. Use ONLY the provided entries to answer. Every claim MUST include a date citation like [Oct 4] or [2024-10-12].`;

  const userPrompt = `
Query: ${query}

Relevant Entries:
${relevantEntries.map(e => `[${e.date}]: ${e.content}`).join('\n\n')}

Answer the query using ONLY these entries. Cite dates for every claim.
`;

  try {
    const result = await model.generateContent(systemPrompt + "\n\n" + userPrompt);
    return result.response.text() || 'Unable to synthesize memories.';
  } catch (error) {
    console.error('Memory synthesis error:', error);
    return 'Unable to process your query at this time. Check if Vertex AI is enabled.';
  }
};
