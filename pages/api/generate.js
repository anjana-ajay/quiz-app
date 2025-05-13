import { GoogleGenerativeAI } from "@google/generative-ai";
export default async function handler(req, res) {
  const { topic } = req.body;
  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `Generate a JSON array where each item represents a question object. Each object should have the following structure:
{
  "question": string,
  "options": [
    { "id": number, "value": string }
  ],
  "correctOption": string
}
Each question should have exactly 4 options. The output should be a JSON array, not enclosed in any object, and ensure the correct option is indicated as the id of the option. The topic is: ${topic}.
`;
    const result = await model.generateContent(prompt);
    const output = await result.response.text();
    const cleanOutput = output.replace(/```/g, "").trim(); // Remove backticks if any
    const formattedOutput = cleanOutput.replace(/^json/, "").trim();
    const questions = JSON.parse(formattedOutput);
    return res.status(200).json(questions);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to generate questions" });
  }
}
