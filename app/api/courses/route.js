// import { db } from "@/configs/db";
// import { STUDY_MATERIAL_TABLE } from "@/configs/schema";
// import { NextResponse } from "next/server";
// import { eq,desc } from 'drizzle-orm';

// export async function POST(req) {
    
//     const {createdBy}=await req.json();

//     const result=await db.select().from(STUDY_MATERIAL_TABLE)
//     .where(eq(STUDY_MATERIAL_TABLE.createdBy,createdBy))
//     .orderBy(desc(STUDY_MATERIAL_TABLE.id))


//     return NextResponse.json({result:result});

// }

// export async function GET(req) {
//     const reqUrl=req.url;
//     const {searchParams}=new URL(reqUrl);
//     const courseId=searchParams?.get('courseId');

//     const course=await db.select().from(STUDY_MATERIAL_TABLE)
//     .where(eq(STUDY_MATERIAL_TABLE.courseId,courseId));

//     return NextResponse.json({result:course[0]});
        
    
// }


// File: E:\LMS_Project\sorted\app\api\courses\route.js

import { db } from "@/configs/db";
import { STUDY_MATERIAL_TABLE } from "@/configs/schema";
import { NextResponse } from "next/server";
import { eq, desc, or } from 'drizzle-orm'; // 1. Import 'or'

export async function POST(req) {
    
    const {createdBy}=await req.json();
    const demoEmail = 'demo@sortedd.com'; // 2. Define your special demo email

    const result = await db.select().from(STUDY_MATERIAL_TABLE)
    // 3. Update the 'where' clause to use 'or'
    .where(
      or(
        eq(STUDY_MATERIAL_TABLE.createdBy, createdBy),
        eq(STUDY_MATERIAL_TABLE.createdBy, demoEmail)
      )
    )
    .orderBy(desc(STUDY_MATERIAL_TABLE.id));


    return NextResponse.json({result:result});

}

export async function GET(req) {
    const reqUrl=req.url;
    const {searchParams}=new URL(reqUrl);
    const courseId=searchParams?.get('courseId');

    const course=await db.select().from(STUDY_MATERIAL_TABLE)
    .where(eq(STUDY_MATERIAL_TABLE.courseId,courseId));

    return NextResponse.json({result:course[0]});
        
    
}