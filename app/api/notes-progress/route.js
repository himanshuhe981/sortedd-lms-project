import { db } from '@/configs/db';
import { CHAPTER_NOTES_TABLE, STUDY_MATERIAL_TABLE } from '@/configs/schema';
import { eq, and } from 'drizzle-orm';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { courseId, chapterId, readStatus, globalProgress } = await request.json();

    console.log("📥 Received data for saving:", { 
      courseId, 
      chapterId, 
      readStatus, 
      globalProgress 
    });

    if (!courseId || chapterId == null || readStatus == null || globalProgress == null) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Convert chapterId to number
    const numericChapterId = Number(chapterId);

    // Update readStatus - Drizzle will handle JSON serialization
    const updatedChapter = await db.update(CHAPTER_NOTES_TABLE)
      .set({ 
        readStatus: readStatus // Direct assignment, Drizzle handles JSON
      })
      .where(and(
        eq(CHAPTER_NOTES_TABLE.courseId, courseId),
        eq(CHAPTER_NOTES_TABLE.chapterId, numericChapterId)
      ))
      .returning();

    console.log("✅ CHAPTER UPDATED:", updatedChapter);

    // Update overall course progress
    const updatedCourse = await db.update(STUDY_MATERIAL_TABLE)
      .set({ progress: globalProgress })
      .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId))
      .returning();

    console.log("✅ COURSE PROGRESS UPDATED:", updatedCourse);

    return NextResponse.json({ 
      success: true,
      updatedChapter,
      updatedCourse 
    });

  } catch (error) {
    console.error("❌ Error updating progress:", error);
    return NextResponse.json({ error: 'Failed to update progress: ' + error.message }, { status: 500 });
  }
}

// GET endpoint to fetch saved progress
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const courseId = searchParams.get('courseId');
    
    if (!courseId) {
      return NextResponse.json({ error: 'courseId is required' }, { status: 400 });
    }

    console.log("📥 Fetching progress for course:", courseId);

    // Fetch all chapters for this course with their readStatus
    const chapters = await db.select()
      .from(CHAPTER_NOTES_TABLE)
      .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

    console.log("📥 Fetched chapters from DB:", chapters.length);

    // Transform the data to match our frontend structure
    const readStatus = {};
    chapters.forEach(chapter => {
      if (chapter.readStatus) {
        // For drizzle, readStatus might already be an object
        // If it's a string, parse it; otherwise use as-is
        if (typeof chapter.readStatus === 'string') {
          try {
            readStatus[chapter.chapterId] = JSON.parse(chapter.readStatus);
          } catch (e) {
            console.error("❌ Error parsing readStatus:", e);
            readStatus[chapter.chapterId] = {};
          }
        } else {
          readStatus[chapter.chapterId] = chapter.readStatus || {};
        }
      } else {
        readStatus[chapter.chapterId] = {};
      }
    });

    // Fetch course progress
    const course = await db.select()
      .from(STUDY_MATERIAL_TABLE)
      .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId))
      .limit(1);

    const globalProgress = course[0]?.progress || 0;

    console.log("✅ Returning progress data:", {
      readStatusKeys: Object.keys(readStatus),
      globalProgress
    });

    return NextResponse.json({
      readStatus,
      globalProgress,
      chapters: chapters.map(ch => ({
        chapterId: ch.chapterId,
        readStatus: ch.readStatus
      }))
    });

  } catch (error) {
    console.error("❌ Error fetching progress:", error);
    return NextResponse.json({ error: 'Failed to fetch progress: ' + error.message }, { status: 500 });
  }
}