// // configs/AiModel.js


// ------------------ GEMINI VERSION NOT WORKING GOOD-------------------------


// import { GoogleGenerativeAI } from "@google/generative-ai";

// // 1. Initialize the main genAI class
// console.log("SERVER_API_KEY_CHECK:", process.env.GEMINI_API_KEY);
// const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY);

// // 2. Define your generation config from the tutorial
// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 40,
//   maxOutputTokens: 8192,
//   responseMimeType: "application/json", // This is the JSON setting
// };

// // 3. Export the model itself
// export const courseOutlineAiModel = genAI.getGenerativeModel({
//   model: 'gemini-2.5-pro',
//   generationConfig: generationConfig,
// });
// configs/AiModel.js


// ----------------------------------- CHATGPT VERSION 1(WORKS A BIT SERVICE OVERLOAD ISSUE)-----------------------------------


// import { GoogleGenerativeAI } from "@google/generative-ai";

// // 1. Initialize the main genAI class
// console.log("SERVER_API_KEY_CHECK:", process.env.GEMINI_API_KEY);

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// // 2. Define your generation config
// const generationConfig = {
//   temperature: 1,
//   topP: 0.95,
//   topK: 40,
//   maxOutputTokens: 8192,
//   responseMimeType: "application/json",
// };

// // 3. Export the model itself
// export const courseOutlineAiModel = genAI.getGenerativeModel({
//   model: "gemini-2.5-pro", // or "gemini-2.0-pro-exp" if you have early access
//   generationConfig,
// });

// configs/AiModel.js


// ----------------------------------- CHATGPT VERSION 2 (WORKING FINE)-----------------------------------


// 


// /configs/AiModel.js

import { GoogleGenerativeAI } from "@google/generative-ai";

// --- 1️ Sanity check ---
if (!process.env.GEMINI_API_KEY) {
  console.error(" Missing GEMINI_API_KEY in environment variables!");
}

// --- 2️ Initialize Gemini client ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// --- 3️ Generation config ---
const generationConfig = {
  temperature: 0.9, // balance creativity and accuracy
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

// --- 4️ Export the model (latest supported version) ---
export const courseOutlineAiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-pro",
  generationConfig,
});


// ------------------------------ FOR NOTES GENERATION FEATURE-------------------------
export const generateNotesAiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-pro",
  generationConfig: {
    temperature: 0.8,
    topP: 0.9,
    maxOutputTokens: 8192,
    responseMimeType: "text/plain", // Output clean HTML
  },
});

//-----------------for study type generation---------------------------------

//Flashcard model

export const GenerateStudyTypeContentAiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-pro",
  generationConfig: {
    temperature: 0.8,
    topP: 0.9,
    maxOutputTokens: 8192,
    responseMimeType: "application/json", 
  },
});

//quiz model

export const GenerateQuizAiModel = genAI.getGenerativeModel({
  model: "gemini-2.5-pro",
  generationConfig: {
    temperature: 0.8,
    topP: 0.9,
    maxOutputTokens: 8192,
    responseMimeType: "application/json", 
  },
});