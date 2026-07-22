import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_KEY,
});

class GeminiService {
  async analyzeGithubProfile(profile, repositories) {
    try {
      const prompt = `
You are an expert technical recruiter and senior software engineer.

Analyze the following GitHub profile.

GitHub Profile:
${JSON.stringify(profile, null, 2)}

Repositories:
${JSON.stringify(repositories, null, 2)}

Return ONLY a raw JSON object.

Do not wrap the response in Markdown.
Do not use triplet backticks
Do NOT use **bold**, *, #, bullet symbols, or code blocks.
Return plain text only.
Do not add explanations.
Do not add any text before or after the JSON.
GIVE OVERALL RATING ONLY IN FORM OF OUT OF 10 LIKE , 3/10

{
  "overallRating": "",
  "developerLevel": "",
  "strongestSkills": [],
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "bestRepository": "",
  "resumeReadiness": "",
  "interviewReadiness": "",
  "suggestions": [],
  "finalSummary": ""
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      let text = response.text;

      text = text.replace(/```json/g, "");
      text = text.replace(/```/g, "");
      text = text.trim();

      try {
        return JSON.parse(text);
      } catch (error) {
        console.error("Invalid JSON returned by Gemini:");
        console.log(text);
        throw error;
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      throw error;
    }
  }
}

const geminiService = new GeminiService();

export default geminiService;