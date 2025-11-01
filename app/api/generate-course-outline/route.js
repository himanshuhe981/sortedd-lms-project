// app/api/generate-course-outline/route.js


// ----------------------------------- CHATGPT + GEMINI VERSION 1 (WORKS A BIT SERVICE OVERLOAD ISSUE)-----------------------------------

// import { courseOutlineAiModel } from "@/configs/AiModel";
// import { STUDY_MATERIAL_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { db } from "@/configs/db"; // <-- THIS WAS MISSING

// // --- Your buildPrompt function is perfect, leave it here ---
// function buildPrompt(topic, category, difficulty) {
//   return `You are an expert curriculum designer and AI assistant. Your task is to generate a comprehensive study plan based on the user's inputs, formatted as a perfect JSON object.

// **User Inputs:**
// * **Topic:** ${topic}
// * **Category/Goal:** ${category}
// * **Difficulty:** ${difficulty}

// **Instructions:**
// 1.  Generate a study plan tailored to the user's **Category/Goal**.
//     * If "Exam" or "Coding Prep," focus on core concepts.
//     * If "Job Interview," focus on common questions and practical applications.
// 2.  The plan's content must match the requested **Difficulty** level.
// 3.  Provide a reasonable "estimated_time" for each chapter and an "estimated_total_time" for the whole course.
// 4.  You **must** respond with **only** a valid JSON object. Do not include any introductory text, concluding remarks, or markdown formatting (like \`\`\`json ... \`\`\`).

// **Required JSON Schema:**
// {
//   "course_summary": {
//     "title": "A concise and professional title for the study plan. Example: 'Python for Exam - Easy Level'",
//     "description": "A 2-3 sentence overview of what this study plan covers and its learning objective.",
//     "estimated_total_time": "The total estimated time to complete the entire course. Example: '18 hours'"
//   },
//   "chapters": [
//     {
//       "title": "Title for Chapter 1. Example: 'Introduction to Python'",
//       "summary": "A brief summary of what this chapter covers.",
//       "estimated_time": "The estimated time to complete this chapter. Example: '2 hours'"
//     },
//     {
//       "title": "Title for Chapter 2",
//       "summary": "A brief summary of what this chapter covers.",
//       "estimated_time": "The estimated time to complete this chapter."
//     }
//   ]
// }
// `;
// }
// // --------------------------------------------------------


// export async function POST(req) {
//   // We add try/catch to see the REAL error in the terminal
//   try {
//     const { courseId, topic, courseType, difficultyLevel, createdBy } = await req.json();

//     const PROMPT = buildPrompt(topic, courseType, difficultyLevel);

//     // --- FIX: Use .generateContent() not .sendMessage() ---
//     const aiResult = await courseOutlineAiModel.generateContent(PROMPT);
//     const aiResp = await aiResult.response.text();

//     // Parse the text response into a JSON object
//     const aiResult = JSON.parse(aiResp);

//     // Insert into the database
//     const dbResult = await db.insert(STUDY_MATERIAL_TABLE).values({
//       courseId: courseId,
//       courseType: courseType,
//       difficultyLevel: difficultyLevel,
//       topic: topic,
//       createdBy: createdBy,
//       courseLayout: aiResult, // Pass the parsed JSON object
//     }).returning({ id: STUDY_MATERIAL_TABLE.id }); // FIX: Correct 'returning' syntax

//     return NextResponse.json({ result: dbResult[0] });

//   } catch (error) {
//     // This will print the detailed error to your VS Code terminal
//     console.error("[API_CRASH]", error);
//     return new NextResponse(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
//   }
// }



// ----------------------------------- CHATGPT VERSION 2 (WORKING FINE)-----------------------------------

// 



// app/api/generate-course-outline/route.js

import { courseOutlineAiModel } from "@/configs/AiModel";
import { STUDY_MATERIAL_TABLE } from "@/configs/schema";
import { db } from "@/configs/db";
import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";


// --- Build the AI Prompt ---
function buildPrompt(topic, category, difficulty) {
  return `You are an expert curriculum designer and AI assistant. Your task is to generate a comprehensive study plan based on the user's inputs, formatted as a valid JSON object.

**User Inputs:**
- Topic: ${topic}
- Category/Goal: ${category}
- Difficulty: ${difficulty}

**Instructions:**
1. Create a detailed study plan that matches the given topic and category.
2. Include the difficulty level clearly in the JSON.
3. Each chapter must include a list of specific "topics" covered inside it.
4. Every time, respond with **only** valid JSON — no markdown, no comments, no text outside the JSON.
5. Make sure every key name is consistent with the schema below.

**Required JSON Schema:**
{
  "course_summary": {
    "title": "String — concise professional title like 'Java for Interviews - Moderate Level'",
    "description": "String — a short 2-3 sentence overview of the course",
    "difficulty": "${difficulty}",
    take these for refernces and you are free to geenrate your own emoji too:
        - 💻 for programming or coding topics  
        - 🧠 for theory-based or conceptual chapters  
        - ⚙️ for engineering or technical mechanisms  
        - 💡 for understanding and insights  
        - 📊 for data or analysis  
        - 🧪 for science or experiments  
        - 🔍 for problem-solving  
        - 🚀 for innovation or advanced content  
        The emoji must be semantically relevant and appear before the chapter title in the generated HTML (e.g., <h2>💡 Introduction to Circuits</h2>).
    "estimated_total_time": "String — e.g. '12 hours'"
  },
  "chapters": [
    {
      "title": "String — Chapter title",
      "summary": "String — short overview of the chapter",
      "estimated_time": "String — e.g. '90 minutes'",

      "topics": [
        "String — topic name 1",
        "String — topic name 2",
        "String — topic name 3"
      ]
    }
  ]
}
`;
}

// --- Helper: Retry Gemini in case of overload (503 errors) ---
async function safeGenerateContent(prompt, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(` Attempt ${attempt} to contact Gemini...`);
      const result = await courseOutlineAiModel.generateContent(prompt);
      return await result.response.text();
    } catch (err) {
      console.error(` Gemini failed (attempt ${attempt}):`, err.message);
      if (attempt === retries) throw err;
      const delay = 2000 * attempt;
      console.log(`⏳ Retrying in ${delay / 1000}s...`);
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

// --- API Route ---
export async function POST(req) {
  try {
    const { courseId, topic, courseType, difficultyLevel, createdBy } =
      await req.json();

    const PROMPT = buildPrompt(topic, courseType, difficultyLevel);

    // Generate course outline
    const aiResp = await safeGenerateContent(PROMPT);
    const aiResult = JSON.parse(aiResp);

    //  Save to DB (Drizzle + Neon)
    const dbResult = await db
      .insert(STUDY_MATERIAL_TABLE)
      .values({
        courseId,
        courseType,
        difficultyLevel,
        topic,
        createdBy,
        courseLayout: aiResult, // store JSON directly
      })
      .returning({ id: STUDY_MATERIAL_TABLE.id,courseId: STUDY_MATERIAL_TABLE.courseId, courseLayout: STUDY_MATERIAL_TABLE.courseLayout });//-----added extra courseId: STUDY_MATERIAL_TABLE.courseId,

    console.log(" Saved to DB...:", dbResult);

    // const result=await inngest.send({
    // name:'notes.generate',
    // data:{
    //   course:dbResult[0].resp
    // }
    //   })

    const result = await inngest.send({
      name: 'notes.generate',
      data: {
      course: dbResult[0].courseLayout,
      courseId:dbResult[0].courseId //|yaha pe change (dbResult[0].id-->dbResult[0].courseId)
      }
        });


    //  Return result
    return NextResponse.json({
      success: true,
      message: "AI course outline generated and saved successfully.",
      result: dbResult[0],
    });

  } catch (error) {
    console.error("[API_CRASH]", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}


//Trigger the Inngest function to generate chapter notes

