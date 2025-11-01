import { CHAPTER_NOTES_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { eq } from "drizzle-orm";

export async function POST(req){

    const {courseId,studyType}=await req.json();

    console.log("Received:", courseId, studyType); 

    if(studyType=='ALL'){

        const notes=await db.select().from(CHAPTER_NOTES_TABLE)
        .where(eq(CHAPTER_NOTES_TABLE?.courseId,courseId));

        console.log("DB Query result:", notes);

        const result={
            notes:notes,
            flashCard:null,
            quiz:null,
            qa:null
        }
        return NextResponse.json(result);
    }

}