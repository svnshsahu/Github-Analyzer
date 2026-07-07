import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_KEY,
});

export async function analyzeGithubProfile(profile, repos) {
  try {
const prompt = `
            You are an expert software engineer and technical recruiter.

            Analyze the following GitHub profile.

            Profile:

            Name: ${profile.name}
            Username: ${profile.login}
            Bio: ${profile.bio || "No bio"}
            Followers: ${profile.followers}
            Following: ${profile.following}
            Public Repositories: ${profile.public_repos}

            Repositories:

            ${repos.slice(0, 10).map(repo => `
            Repository: ${repo.name}
            Language: ${repo.language || "Unknown"}
            Description: ${repo.description || "No description"}
            Stars: ${repo.stargazers_count}
            Forks: ${repo.forks_count}
            `).join("\n")}

            Return ONLY valid JSON.
            GIVE OVERALL RATING ALWAYS IN FORM OF ( OUT OF 10 ) .
            Do not use Markdown.
            Do not use **bold**, *italic*, bullet symbols like *, #, or backticks.
            Every string value must contain plain text only.

            Use exactly this structure:

            {
              "overallRating": "",
              "developerLevel": "",
              "strongestSkills": [],
              "strengths": [],
              "weaknesses": [],
              "missingSkills": [],
              "bestRepository": {
                "name": "",
                "reason": ""
              },
              "suggestions": [],
              "resumeReadiness": "",
              "interviewReadiness": "",
              "finalSummary": ""
            }
            `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    const analysis = JSON.parse(response.text);
    return analysis;
  } catch (error) {
    console.error(error);
    return null;
  }
}

