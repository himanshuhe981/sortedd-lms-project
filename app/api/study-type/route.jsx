import { CHAPTER_NOTES_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { eq } from "drizzle-orm";
import { and } from "drizzle-orm";

export async function POST(req){

    const {courseId,studyType}=await req.json();

    console.log("Received:", courseId, studyType); 

    if(studyType=='ALL'){

        const notes=await db.select().from(CHAPTER_NOTES_TABLE)
        .where(eq(CHAPTER_NOTES_TABLE?.courseId,courseId));

        // console.log("DB Query result:", notes);

        const contentList=await db.select().from(STUDY_TYPE_CONTENT_TABLE)
        .where(eq(STUDY_TYPE_CONTENT_TABLE?.courseId,courseId))

        const result={
            notes:notes,
            flashCard:contentList?.find(item=>item.type=='Flashcard'),
            quiz:contentList?.find(item=>item.type=='Quiz'),
            qa:null
        }
        return NextResponse.json(result);
    }
    else if(studyType=='notes')
    {
        const notes=await db.select().from(CHAPTER_NOTES_TABLE)
        .where(eq(CHAPTER_NOTES_TABLE?.courseId,courseId));

        return NextResponse.json(notes);
    }
    else{

        const result=await db.select().from(STUDY_TYPE_CONTENT_TABLE)
        .where(and(eq(STUDY_TYPE_CONTENT_TABLE?.courseId,courseId),eq(STUDY_TYPE_CONTENT_TABLE.type,studyType)));
      
        return NextResponse.json(result[0]);

    }

}

// import { CHAPTER_NOTES_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { db } from "@/configs/db";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   const { courseId, studyType } = await req.json();

//   // console.log("Received:", courseId, studyType); 

//   const notes = await db.select().from(CHAPTER_NOTES_TABLE)
//     .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

//   // console.log("DB Query result:", notes);

//   const contentList=await db.select().from(STUDY_TYPE_CONTENT_TABLE)
//   .where(eq(STUDY_TYPE_CONTENT_TABLE?.courseId,courseId))

//   // 🧠 Ensure we’re sending actual text, not escaped HTML
//   const cleanNotes = notes.map(n => ({
//     ...n,
//     notes: typeof n.notes === "string" 
//       ? n.notes.replace(/&lt;/g, "<").replace(/&gt;/g, ">") 
//       : n.notes
//   }));

//   if (studyType === "ALL") {
//     return NextResponse.json({
//       notes: cleanNotes,
//       flashCard: contentList?.find(item=>item.type=='Flashcard'),
//       quiz: null,
//       qa: null
//     });
//   }

//   if (studyType === "notes") {
//     return NextResponse.json(cleanNotes);
//   }
// }
