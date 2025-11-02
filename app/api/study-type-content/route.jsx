import { STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { inngest } from "@/inngest/client";

export async function POST(req) {
    const {chapters,courseId,type}=await req.json();

    const PROMPT = `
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


    //insert Record to DB ,Update status to Generating...

    const result=await db.insert(STUDY_TYPE_CONTENT_TABLE).values({
        courseId:courseId,
        type:type
    }).returning({id:STUDY_TYPE_CONTENT_TABLE.id});

    //Trigger Inngest Function
    inngest.send({
        name:'studyType.content',
        data:{
            studyType:type,
            prompt:PROMPT,
            courseId:courseId,
            recordId:result[0].id
        }
    })

    return NextResponse.json(result[0].id)

}