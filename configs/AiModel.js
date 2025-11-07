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

// --------------current working before integrating open ai------------------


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

//---------------new code for integrating open ai too------------------------

// import { GoogleGenerativeAI } from "@google/generative-ai";
// import OpenAI from "openai";

// const provider = process.env.AI_PROVIDER || "gemini"; // "gemini" | "openai"

// // -------------------- GEMINI SETUP --------------------
// let genAI = null;
// if (process.env.GEMINI_API_KEY) {
//   genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// }

// const geminiTextModel = genAI?.getGenerativeModel({
//   model: "gemini-2.5-pro",
// });

// const geminiJsonModel = genAI?.getGenerativeModel({
//   model: "gemini-2.5-pro",
//   generationConfig: { responseMimeType: "application/json" },
// });

// // -------------------- OPENAI SETUP --------------------
// let openai = null;
// if (process.env.OPENAI_API_KEY) {
//   openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// }

// // ✅ Utility: Run Text generation
// async function runText(prompt) {
//   if (provider === "openai" && openai) {
//     const res = await openai.chat.completions.create({
//       model: "gpt-4o",
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.8,
//     });
//     return res.choices[0].message.content;
//   }

//   // Default: Gemini
//   const result = await geminiTextModel.generateContent(prompt);
//   return await result.response.text();
// }

// // ✅ Utility: Run JSON generation
// async function runJson(prompt) {
//   if (provider === "openai" && openai) {
//     const res = await openai.chat.completions.create({
//       model: "gpt-4o-mini", // fast + structured
//       response_format: { type: "json_object" },
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.6,
//     });
//     return JSON.parse(res.choices[0].message.content);
//   }

//   // Default Gemini JSON
//   const result = await geminiJsonModel.generateContent(prompt);
//   const text = await result.response.text();
//   return JSON.parse(text);
// }

// // -------------------- EXPORT MODELS (keeps your APIs same) --------------------

// // ✅ For Course Outline
// export const courseOutlineAiModel = {
//   generateContent: (prompt) => runJson(prompt),
// };

// // ✅ For Notes (HTML)
// export const generateNotesAiModel = {
//   generateContent: (prompt) => runText(prompt),
// };

// // ✅ For Flashcards, Cheatsheet, Mindmap, Quiz
// export const GenerateStudyTypeContentAiModel = {
//   generateContent: (prompt) => runJson(prompt),
// };

// export const GenerateQuizAiModel = {
//   generateContent: (prompt) => runJson(prompt),
// };
