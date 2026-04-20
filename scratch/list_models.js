const { GoogleGenAI } = require("@google/genai");

// User's key
const ai = new GoogleGenAI({ apiKey: "AIzaSyC7bHGgAavT6P5YEJIlhM5Si4E2q0wRKgM" });

async function listAvailableModels() {
  try {
    const response = await ai.models.list();
    let hasModels = false;
    for await (const model of response) {
      if (model.supportedActions && model.supportedActions.includes("generateContent")) {
        console.log(`Available: ${model.name}`);
        hasModels = true;
      }
    }
    if (!hasModels) {
        console.log("No generateContent models available on this API key.");
    }
  } catch (error) {
    if (error.status === 429) {
        console.error("FAILED to list models: API key quota is exhausted (429 Too Many Requests).");
    } else {
        console.error("Error listing models:", error);
    }
  }
}

listAvailableModels();
