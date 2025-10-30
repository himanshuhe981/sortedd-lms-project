import { NextResponse } from "next/server";
import { courseOutlineAiModel } from "@/configs/AiModel";

export async function GET() {
  try {
    const prompt = `
      Generate a short JSON response:
      {
        "title": "Sample Course",
        "chapters": [
          { "title": "Intro", "summary": "Basics of AI" }
        ]
      }
    `;

    const aiResult = await courseOutlineAiModel.generateContent(prompt);
    const aiResp = await aiResult.response.text();

    return NextResponse.json({ result: aiResp });
  } catch (error) {
    console.error("❌ TEST API ERROR:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
