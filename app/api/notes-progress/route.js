// // File: app/api/notes-progress/route.js

// import { db } from '@/configs/db'; // Your Drizzle instance
// import { CHAPTER_NOTES_TABLE,STUDY_MATERIAL_TABLE } from '@/configs/schema'; // Your schema
// import { eq, and } from 'drizzle-orm';
// import { NextResponse } from 'next/server';

// export async function POST(request) {
//   try {
//     const { courseId, chapterId, readStatus, globalProgress } = await request.json();

//     if (!courseId || chapterId == null || !readStatus || globalProgress == null) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
//     }

//     // 1. Update the chapter's specific readStatus object
//     await db.update(CHAPTER_NOTES_TABLE)
//       .set({ readStatus: readStatus })
//       .where(and(
//         eq(CHAPTER_NOTES_TABLE.courseId, courseId),
//         eq(CHAPTER_NOTES_TABLE.chapterId, chapterId)
//       ));

//     // 2. Update the main course's overall progress percentage
//     await db.update(STUDY_MATERIAL_TABLE)
//       .set({ progress: globalProgress })
//       .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId));

//     return NextResponse.json({ success: true }, { status: 200 });

//   } catch (error) {
//     console.error("Error updating progress:", error);
//     return NextResponse.json({ error: 'Failed to update progress' }, { status: 500 });
//   }
// }

//------------------------------gpt version-----------


// File: app/api/notes-progress/route.js

import { db } from '@/configs/db';
import { CHAPTER_NOTES_TABLE, STUDY_MATERIAL_TABLE } from '@/configs/schema';
import { eq, and } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { courseId, chapterId, readStatus, globalProgress } = await request.json();

    if (!courseId || chapterId == null || !readStatus || globalProgress == null) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Update readStatus of the specific chapter
    const updatedChapter = await db.update(CHAPTER_NOTES_TABLE)
      .set({ readStatus })
      .where(and(
        eq(CHAPTER_NOTES_TABLE.courseId, courseId),
        eq(CHAPTER_NOTES_TABLE.chapterId, Number(chapterId))      // ✅ critical fix
      ))
      .returning();  // ✅ to confirm update

    console.log("CHAPTER UPDATED:", updatedChapter);

    // Update overall course progress
    const updatedCourse = await db.update(STUDY_MATERIAL_TABLE)
      .set({ progress: globalProgress })
      .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId))
      .returning();  // optional debug help

    console.log("COURSE PROGRESS UPDATED:", updatedCourse);

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Error updating progress:", error);
    return NextResponse.json({ error: 'Failed to update progress' }, { status: 500 });
  }
}


// export async function POST(request) {
//   try {
//     const { courseId, chapterId, readStatus, globalProgress } = await request.json();

//     if (!courseId || chapterId == null || !readStatus || globalProgress == null) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
//     }

//     await db.update(CHAPTER_NOTES_TABLE)
//       .set({ readStatus: readStatus })
//       .where(and(
//         eq(CHAPTER_NOTES_TABLE.courseId, courseId),
//         eq(CHAPTER_NOTES_TABLE.chapterId, Number(chapterId))
//       ));

//     await db.update(STUDY_MATERIAL_TABLE)
//       .set({ progress: globalProgress })
//       .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId));

//     return NextResponse.json({ success: true }, { status: 200 });

//   } catch (error) {
//     console.error("Error updating progress:", error);
//     return NextResponse.json({ error: 'Failed to update progress' }, { status: 500 });
//   }
// }
