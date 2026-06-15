import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// For text generation (articles, resumes)
export const textModel = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });