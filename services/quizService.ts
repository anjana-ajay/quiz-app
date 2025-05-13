import { Question } from "@/models/question";

export const fetchQuestions = async (topic: string): Promise<Question[]> => {
  const response = await fetch(`/data/${topic}-question.json`);
  if (!response.ok) {
    throw new Error("Failed to fetch questions");
  }
  const data = await response.json();
  return data.sort(() => Math.random() - 0.5);
};

export const generateQuestions = async (topic: string) => {
  const response = await fetch("http://localhost:3000/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ topic }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate questions");
  }

  const questions = await response.json();
  return questions;
};
