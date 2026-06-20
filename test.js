const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require("fs");

async function run() {
  const envFile = fs.readFileSync(".env.local", "utf8");
  const keyMatch = envFile.match(/GEMINI_API_KEY=(.*)/);
  if (!keyMatch) {
    console.log("No key found in .env.local");
    return;
  }
  const key = keyMatch[1].trim();
  
  try {
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: "antigravity-preview-05-2026" });
    const res = await model.generateContent("hello");
    console.log("Success:", res.response.text());
  } catch (err) {
    console.error("API Error:");
    console.error(err.message);
    if (err.cause) console.error("Cause:", err.cause);
  }
}

run();
