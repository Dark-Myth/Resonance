import { getGenerativeModel } from 'firebase/ai';
import { vertexAI } from '../config/firebase';
import type { AIJudgeResponse } from '../types';

// Initialize Model
// Vertex AI automatically uses the Firebase Auth credentials
const model = getGenerativeModel(vertexAI, { model: "gemini-2.0-flash" });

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
    console.log("Raw AI Response:", responseText);

    // Robust JSON extraction: Find the first '{' and last '}'
    const startIndex = responseText.indexOf('{');
    const endIndex = responseText.lastIndexOf('}');

    if (startIndex === -1 || endIndex === -1) {
      throw new Error("No JSON found in response");
    }

    const jsonString = responseText.substring(startIndex, endIndex + 1);
    const parsed = JSON.parse(jsonString) as AIJudgeResponse;

    // Ensure required fields exist
    if (typeof parsed.score !== 'number' || !parsed.reasoning) {
      throw new Error("Invalid schema");
    }

    return parsed;
  } catch (error: any) {
    console.warn("AI Parsing Warning:", error);

    // Fallback logic
    return {
      score: 70,
      reasoning: "I sensed a deep reflection, but I'm having trouble quantifying it right now. Keep going.",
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
