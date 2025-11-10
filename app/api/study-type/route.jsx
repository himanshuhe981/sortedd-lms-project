// import { CHAPTER_NOTES_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { db } from "@/configs/db";
// import { eq } from "drizzle-orm";
// import { and } from "drizzle-orm";

// export async function POST(req){

//     const {courseId,studyType}=await req.json();

//     console.log("Received:", courseId, studyType); 

//     if(studyType=='ALL'){

//         const notes=await db.select().from(CHAPTER_NOTES_TABLE)
//         .where(eq(CHAPTER_NOTES_TABLE?.courseId,courseId));

//         // console.log("DB Query result:", notes);

//         const contentList=await db.select().from(STUDY_TYPE_CONTENT_TABLE)
//         .where(eq(STUDY_TYPE_CONTENT_TABLE?.courseId,courseId))

//         const result={
//             notes:notes,
//             flashCard:contentList?.find(item=>item.type=='Flashcard'),
//             quiz:contentList?.find(item=>item.type=='Quiz'),
//             mindmap:contentList?.find(item=>item.type=='Mindmap'),
//         }
//         return NextResponse.json(result);
//     }
//     else if(studyType=='notes')
//     {
//         const notes=await db.select().from(CHAPTER_NOTES_TABLE)
//         .where(eq(CHAPTER_NOTES_TABLE?.courseId,courseId));

//         return NextResponse.json(notes);
//     }
//     else{

//         const result=await db.select().from(STUDY_TYPE_CONTENT_TABLE)
//         .where(and(eq(STUDY_TYPE_CONTENT_TABLE?.courseId,courseId),eq(STUDY_TYPE_CONTENT_TABLE.type,studyType)));
      
//         return NextResponse.json((result[0]));


//     }

// }

//------gemini------------------


// File: E:\LMS_Project\sorted\app\api\study-type\route.js

import { CHAPTER_NOTES_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { eq, and, asc } from "drizzle-orm"; // 1. Import 'asc' for ordering

export async function POST(req){

    const {courseId, studyType} = await req.json();

    console.log("Received:", courseId, studyType); 

    if (studyType == 'ALL') {

        const notes = await db.select().from(CHAPTER_NOTES_TABLE)
            // 2. Remove '?' and add 'orderBy'
            .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId))
            .orderBy(asc(CHAPTER_NOTES_TABLE.chapterId));

        const contentList = await db.select().from(STUDY_TYPE_CONTENT_TABLE)
            // 3. Remove '?'
            .where(eq(STUDY_TYPE_CONTENT_TABLE.courseId, courseId));

        const result = {
            notes: notes,
            flashCard: contentList?.find(item => item.type == 'Flashcard'),
            quiz: contentList?.find(item => item.type == 'Quiz'),
            mindmap: contentList?.find(item => item.type == 'Mindmap'),
        }
        return NextResponse.json(result);
    }
    else if (studyType == 'notes')
    {
        const notes = await db.select().from(CHAPTER_NOTES_TABLE)
            // 4. Remove '?' and add 'orderBy'
            .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId))
            .orderBy(asc(CHAPTER_NOTES_TABLE.chapterId));

        return NextResponse.json(notes);
    }
    else {

        const result = await db.select().from(STUDY_TYPE_CONTENT_TABLE)
            // 5. Remove '?' from both
            .where(and(
                eq(STUDY_TYPE_CONTENT_TABLE.courseId, courseId),
                eq(STUDY_TYPE_CONTENT_TABLE.type, studyType)
            ));
      
        return NextResponse.json((result[0]));
    }
}

// -------------------------------------------------

// import { CHAPTER_NOTES_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { db } from "@/configs/db";
// import { eq, and } from "drizzle-orm";

// export async function POST(req) {
//   try {
//     const { courseId, studyType } = await req.json();

//     console.log("Received:", courseId, studyType);

//     if (!courseId || !studyType) {
//       return NextResponse.json({ error: "Missing courseId or studyType" }, { status: 400 });
//     }

//     if (studyType === "ALL") {
//       const notes = await db
//         .select()
//         .from(CHAPTER_NOTES_TABLE)
//         .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

//       const contentList = await db
//         .select()
//         .from(STUDY_TYPE_CONTENT_TABLE)
//         .where(eq(STUDY_TYPE_CONTENT_TABLE.courseId, courseId));

//       const result = {
//         notes: notes,
//         flashCard: contentList.find((item) => item.type === "Flashcard") || null,
//         quiz: contentList.find((item) => item.type === "Quiz") || null,
//         qa: null,
//       };

//       return NextResponse.json(JSON.parse(JSON.stringify(result)));
//     }

//     if (studyType === "notes") {
//       const notes = await db
//         .select()
//         .from(CHAPTER_NOTES_TABLE)
//         .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

//       return NextResponse.json(JSON.parse(JSON.stringify(notes)));
//     }

//     // 🧩 For Quiz, Flashcard, QA, etc.
//     const result = await db
//       .select()
//       .from(STUDY_TYPE_CONTENT_TABLE)
//       .where(
//         and(
//           eq(STUDY_TYPE_CONTENT_TABLE.courseId, courseId),
//           eq(STUDY_TYPE_CONTENT_TABLE.type, studyType)
//         )
//       );

//     // ✅ Guard for undefined result
//     if (!result || result.length === 0) {
//       return NextResponse.json({ message: "No data found for this study type." }, { status: 404 });
//     }

//     // ✅ Safely serialize
//     const safeResult = JSON.parse(JSON.stringify(result[0] ?? {}));

//     return NextResponse.json(safeResult);
//   } catch (error) {
//     console.error("Error in study-type route:", error);
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }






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
