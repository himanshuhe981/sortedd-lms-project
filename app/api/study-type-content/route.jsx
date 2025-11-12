// import { STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { db } from "@/configs/db";
// import { inngest } from "@/inngest/client";

// export async function POST(req) {
//     const {chapters,courseId,type}=await req.json();

//     const PROMPT =type='Flashcard'?`
// You are a flashcard generator for students.

// Generate a JSON ARRAY of 15–20 flashcards for the topic: "${chapters}".

// Each flashcard must be an object with:
//   - "front": a short, clear QUESTION (something the learner would try to answer).
//   - "back": a concise, direct ANSWER (2–3 sentences max, no repetition of the question).

// Guidelines:
// - Only return valid JSON (no markdown, no comments, no explanation text).
// - Avoid numbering or emojis unless they are part of the topic.
// - Make questions conceptually rich (avoid trivial "what is X" repetition).
// - Keep “back” answers clear and factual.

// Example format:
// [
//   {
//     "front": "What is the purpose of useEffect in React?",
//     "back": "It lets you perform side effects like data fetching or DOM manipulation after rendering."
//   },
//   {
//     "front": "How does Next.js perform server-side rendering?",
//     "back": "Next.js runs React components on the server and sends pre-rendered HTML to the client."
//   }
// ]
// `:`Generate a quiz on the following topics or chapters: "${chapters}".

// Each quiz must include:
// - A clear title summarizing the quiz topic.
// - 10 multiple-choice questions.
// - Each question should have 4 options.
// - Include the correct answer for each question.

// Output strictly in JSON format with this structure:

// {
//   "quizTitle": "<title of the quiz>",
//   "questions": [
//     {
//       "question": "<question text>",
//       "options": ["<option1>", "<option2>", "<option3>", "<option4>"],
//       "answer": "<correct answer text>"
//     }
//   ]
// }

// Do not include any explanation, markdown, or extra text outside the JSON.
// `;


//     //insert Record to DB ,Update status to Generating...

//     const result=await db.insert(STUDY_TYPE_CONTENT_TABLE).values({
//         courseId:courseId,
//         type:type
//     }).returning({id:STUDY_TYPE_CONTENT_TABLE.id});

//     //Trigger Inngest Function
//     inngest.send({
//         name:'studyType.content',
//         data:{
//             studyType:type,
//             prompt:PROMPT,
//             courseId:courseId,
//             recordId:result[0].id
//         }
//     })

//     return NextResponse.json(result[0].id)

// }

import { STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { inngest } from "@/inngest/client";

export async function POST(req) {
  const { chapters, courseId, type } = await req.json();

  // Use let (not const) since we're assigning dynamically
  let PROMPT;

  if (type === "Flashcard") {
    PROMPT = `
You are a flashcard generator for students.

Generate a JSON ARRAY of 15–20 flashcards for the topic: "${chapters}".

Each flashcard must be an object with:
  - "front": a short, clear QUESTION (something the learner would try to answer).
  - "back": a concise, direct ANSWER (2–3 sentences max, no repetition of the question).

Guidelines:
- Only return valid JSON (no markdown, no comments, no explanation text).
- Avoid numbering or emojis unless they are part of the topic.
- Make questions conceptually rich (avoid trivial "what is X" repetition).
- Keep “back” answers clear and factual.

Example format:
[
  {
    "front": "What is the purpose of useEffect in React?",
    "back": "It lets you perform side effects like data fetching or DOM manipulation after rendering."
  },
  {
    "front": "How does Next.js perform server-side rendering?",
    "back": "Next.js runs React components on the server and sends pre-rendered HTML to the client."
  }
]
`;
  } else if (type === "Quiz") {

    PROMPT = `
You are a quiz generator for students.

Generate a SINGLE JSON OBJECT representing a quiz on the following topics or chapters: "${chapters}".

The quiz must include:
  - "quizTitle": a clear and concise title summarizing the topic.
  - "questions": an array of exactly 10 question objects.

Each question object must have:
  - "question": a short, clear question (multiple-choice style).
  - "options": an array of 4 plausible answer options (strings).
  - "answer": the correct option (must match one of the options exactly).

CRITICAL REQUIREMENTS:
- Return ONLY a SINGLE JSON OBJECT, not an array of quizzes
- The output must start with { and end with }
- "questions" must contain exactly 10 items
- No markdown, no comments, no explanation text
- Avoid numbering, emojis, or decorative text
- Ensure all options are distinct and related to the topic
- Answers should be factual and unambiguous

Example format:
{
  "quizTitle": "Foundations of Next.js Routing",
  "questions": [
    {
      "question": "What is the purpose of the App Router in Next.js?",
      "options": [
        "To handle static asset optimization",
        "To define server-side rendering logic",
        "To manage page and layout structure",
        "To compile TypeScript files"
      ],
      "answer": "To manage page and layout structure"
    }
  ]
}
`;

//     PROMPT = `
// You are a quiz generator for students.

// Generate a JSON OBJECT representing a quiz on the following topics or chapters: "${chapters}".

// Each quiz must include:
//   - "quizTitle": a clear and concise title summarizing the topic.
//   - "questions": an array of exactly 10 question objects.

// Each question object must have:
//   - "question": a short, clear question (multiple-choice style).
//   - "options": an array of 4 plausible answer options (strings).
//   - "answer": the correct option (must match one of the options exactly).

// Guidelines:
// - Only return valid JSON (no markdown, no comments, no explanation text).
// - Avoid numbering, emojis, or decorative text.
// - Ensure all options are distinct and related to the topic.
// - Keep question wording precise and academically sound.
// - Answers should be factual and unambiguous.

// Example format:
// {
//   "quizTitle": "Foundations of Next.js Routing",
//   "questions": [
//     {
//       "question": "What is the purpose of the App Router in Next.js?",
//       "options": [
//         "To handle static asset optimization",
//         "To define server-side rendering logic",
//         "To manage page and layout structure",
//         "To compile TypeScript files"
//       ],
//       "answer": "To manage page and layout structure"
//     },
//     {
//       "question": "Which directory does the App Router use for defining routes?",
//       "options": [
//         "src/pages",
//         "src/routes",
//         "app/",
//         "router/"
//       ],
//       "answer": "app/"
//     }
//   ]
// }
// `;

  } else if(type === "Mindmap"){

    PROMPT = `
You are a study-mindmap generator for students.

Generate a JSON OBJECT with exactly two fields: "mindmap" and "cheatsheet".

1) "mindmap" must be a JSON ARRAY of objects.  
Each object must have:
  - "title": a short clear concept (string)
  - "subtopics": an ARRAY of 3-7 short related subtopic strings

FORMAT EXAMPLE FOR "mindmap":
"mindmap": [
  {
    "title": "Dynamic Programming Basics",
    "subtopics": [
      "Optimal Substructure",
      "Overlapping Subproblems",
      "Memoization",
      "Tabulation"
    ]
  },
  {
    "title": "Classic DP Problems",
    "subtopics": [
      "Knapsack",
      "LCS",
      "LIS",
      "Edit Distance"
    ]
  }
]

2) "cheatsheet" must be a JSON ARRAY of objects.
Each object must have:
  - "topic": concept name (string)
  - "summary": 1-3 sentence explanation (string)

Return ONLY valid JSON.  
Do not include markdown, comments, titles, or explanations outside the JSON.
Use the topic: "${chapters}"

`;

  }
  
  else {
    PROMPT = `Unknown study type: ${type}.`;
  }

  // Insert record to DB
  const result = await db
    .insert(STUDY_TYPE_CONTENT_TABLE)
    .values({
      courseId: courseId,
      type: type,
    })
    .returning({ id: STUDY_TYPE_CONTENT_TABLE.id });

  // Trigger Inngest Function
  await inngest.send({
    name: "studyType.content",
    data: {
      studyType: type,
      prompt: PROMPT,
      courseId: courseId,
      recordId: result[0].id,
    },
  });

  return NextResponse.json(result[0].id);
}
