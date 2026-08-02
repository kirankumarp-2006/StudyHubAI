import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY || '';

let genAI = null;
let model = null;

if (apiKey && apiKey !== 'your_gemini_api_key_here') {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    console.log('⚡ Gemini AI API initialized successfully.');
  } catch (err) {
    console.warn('⚠️ Could not initialize Gemini AI client:', err.message);
  }
} else {
  console.log('ℹ️ GEMINI_API_KEY not set in .env. Interactive Gemini AI features will use fallback smart assistant or user-provided keys.');
}

export const getGeminiModel = (customApiKey) => {
  const keyToUse = customApiKey || apiKey;
  if (!keyToUse) return null;
  try {
    const aiInstance = new GoogleGenerativeAI(keyToUse);
    return aiInstance.getGenerativeModel({ model: 'gemini-1.5-flash' });
  } catch (e) {
    return null;
  }
};

export default model;
