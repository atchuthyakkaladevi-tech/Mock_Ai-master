const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = "AIzaSyC7bHGgAavT6P5YEJIlhM5Si4E2q0wRKgM"; // User's key
const genAI = new GoogleGenerativeAI(apiKey);

async function testModel(modelName) {
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    const result = await model.generateContent("Say hello in one word");
    console.log(`SUCCESS with ${modelName}! Response:`, result.response.text());
    return true;
  } catch (error) {
    if (error.message.includes("429")) {
        console.error(`FAILED with ${modelName}: Quota Exceeded (429)`);
    } else {
        console.error(`FAILED with ${modelName}:`, error.message);
    }
    return false;
  }
}

async function run() {
  await testModel("gemini-1.5-flash");
  await testModel("gemini-1.5-flash-8b");
  await testModel("gemini-1.5-pro");
  await testModel("gemini-1.0-pro");
}

run();
