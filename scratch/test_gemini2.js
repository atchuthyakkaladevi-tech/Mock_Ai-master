const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: "AIzaSyC7bHGgAavT6P5YEJIlhM5Si4E2q0wRKgM" });

async function testModel(modelName) {
  try {
    const result = await ai.models.generateContent({
      model: modelName,
      contents: "Say hello in one word",
    });
    console.log(`SUCCESS with ${modelName}! Response:`, result.text);
    return true;
  } catch (error) {
    if (error.status === 429) {
        console.error(`FAILED with ${modelName}: Quota Exceeded (429)`);
    } else {
        console.error(`FAILED with ${modelName}:`, error.message);
    }
    return false;
  }
}

async function run() {
  await testModel("gemini-3.1-pro-preview");
  await testModel("gemini-flash-latest");
  await testModel("gemini-2.0-flash");
}

run();
