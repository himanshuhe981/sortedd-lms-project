import { inngest } from "./client";
import { db } from "@/configs/db";
import { CHAPTER_NOTES_TABLE, STUDY_MATERIAL_TABLE } from "@/configs/schema";
import { generateNotesAiModel } from "@/configs/AiModel"; // ✅ we’ll make this next
import { eq,and} from "drizzle-orm";

// import { Inngest } from "inngest";
// import { inngest } from "./client";
// import { db } from "@/configs/db";
// import { CHAPTER_NOTES_TABLE, STUDY_MATERIAL_TABLE, USER_TABLE } from "@/configs/schema";
// import { eq } from "drizzle-orm";
// import React from "react";

export const helloWorld = inngest.createFunction(
  { id: "hello-world" },
  { event: "test/hello.world" },
  async ({ event, step }) => {
    await step.sleep("wait-a-moment", "1s");
    return { message: `Hello ${event.data.email}!` };
  },
);

export const CreateNewUser=inngest.createFunction(
  {id:'create-user'},
  {event:'user.create'},

  async({event,step}) =>{

    const {user}=event.data;

    // to get the event data
    const result=await step.run('check the useand cerate new if not present',async()=>{
      const CheckIsNewUser =async() => {
        const result=await db.select().from(USER_TABLE)
        .where(eq(USER_TABLE.email,user?.primaryEmailAddress?.emailAddress))

        console.log(result);

        if(result?.length==0){
        //if user is not then add it to DB

        const userResp=await db.insert(USER_TABLE).values({
            name:user?.fullName,
            email:user?.primaryEmailAddress?.emailAddress
        }).returning({id:USER_TABLE.id})

        return user;

        console.log(userResp);
        
    }
    return result;

    

    }
      
      

    })

    return'success';

  }

    //to implement to send welcome email to user who newly sign up

    //to implement send email to user after 3 days of once  a  user joins


);

// export const GenerateNotes=inngest.createFunction(
//   {id:'generate-course'},
//   {event:'notes-generate'},
//   async({event,step})=>{
//     const {course}=event.data;

//     // Generate notes for each chapter with ai

//     const notesResult=await step.run('Generate Chapter Notes',async()=>{
//        const Chapters=course?.courseLayout?.chapters;
//        let index=0;
//        Chapters.forEach(async(chapter)=>{
//         const PROMPT='';
//         const result=await generateNotesAiModel.sendMessage(PROMPT);
//         const aiResp=result.response.text();

//         await db.insert(CHAPTER_NOTES_TABLE).values({
//           chapterId:index,
//           courseId:course?.courseId,
//           notes:aiResp
//         })
//         index=index+1;

//        })
//        return 'Completed';
//     })

//     //Update Status to 'Ready from generating'
//     const updatedCourseStatusResult=await step.run('Update Course Status to Ready',async()=>{
//       const result=await db.update(STUDY_MATERIAL_TABLE).set({
//         status:'Ready'
//       }).where(eq(STUDY_MATERIAL_TABLE.courseId,course?.courseId))
//       return 'Success';
//     });

    
//   }
// )



// export const GenerateNotes = inngest.createFunction(
//   { id: "generate-course-notes" },
//   { event: "notes.generate" },
//   async ({ event, step }) => {
//     const { course } = event.data;

//     // Step 1: Generate notes for each chapter
//     const notesResult = await step.run("Generate Chapter Notes", async () => {
//       const chapters = course?.courseLayout?.chapters || [];

//       for (let index = 0; index < chapters.length; index++) {
//         const chapter = chapters[index];

//         const PROMPT = `
//       You are a professional educational content generator. Write detailed, structured, and conceptually rich notes in **HTML format** for the given chapter of a course.

//       The content must be suitable for integration in an online learning app and written in a clear, logically organized manner.

//       ---

//       ### 🧭 COURSE CONTEXT
//       - **Category:** ${course?.courseType}  (exam, job, coding, prep, or practice)
//       - **Topic:** ${course?.topic}
//       - **Difficulty Level:** ${course?.difficultyLevel}
//       - **Course Title:** ${course?.courseLayout?.course_summary?.title}
//       - **Course Description:** ${course?.courseLayout?.course_summary?.description}
//       - **Total Estimated Time:** ${course?.courseLayout?.course_summary?.estimated_total_time}

//       ---

//       ### 📘 CHAPTER DETAILS
//       - **Chapter Title:** ${chapter?.title}
//       - **Chapter Summary:** ${chapter?.summary}
//       - **Estimated Study Time:** ${chapter?.estimated_time}
//       - **Topics in this Chapter:**
//       ${chapter?.topics?.map((t, i) => `${i + 1}. ${t}`).join("\n")}

//       ---

//       ### 🧩 INSTRUCTIONS
//       1. Generate full educational content for this chapter covering **every listed topic**.
//       2. Output must be in **pure HTML** (no <html>, <head>, <body>, or <title> tags).
//       3. Use these formatting rules:
//          - <h2> → Chapter title  
//          - <h3> → Topic titles  
//          - <p> → Explanations  
//          - <ul>/<li> → Bullet points  
//          - <b> or <i> → Highlight important terms  
//          - <pre><code>...</code></pre> → Use for equations or coding examples (if applicable)
//       4. Maintain a consistent academic tone depending on **category**:
//          - **exam:** concise theory, definitions, formulas, and typical problem types.  
//          - **job:** practical insights, interview-style explanations, and examples.  
//          - **coding:** algorithmic explanations, syntax, and performance notes.  
//          - **prep:** guided conceptual flow with short takeaways after each topic.  
//          - **practice:** interactive tone with “Try This” and “Key Insight” style examples.
//       5. Match the **depth** of content to the difficulty:
//          - *Easy* → focus on fundamentals and clear explanations.  
//          - *Moderate* → include moderate derivations, examples, and connections.  
//          - *Hard* → cover deep theory, derivations, and edge-case analysis.
//       6. End with a short **“Chapter Recap”** section summarizing the key points.

//       ---

//       ### 🧠 OUTPUT EXAMPLE STRUCTURE

//       <h2>Foundations: EM Waves and Transmission Lines</h2>
//       <p>Understanding electromagnetic wave behavior...</p>

//       <h3>1. Review of Maxwells Equations</h3>
//       <p>Maxwells equations form the cornerstone...</p>

//       <ul>
//         <li>Gausss Law</li>
//         <li>Faradays Law</li>
//         <li>Ampères Circuital Law</li>
//       </ul>

//       <h3>2. Uniform Plane Waves</h3>
//       <p>Plane waves propagate through free space...</p>

//       <h3>Chapter Recap</h3>
//       <ul>
//         <li>Maxwells equations form the theoretical base...</li>
//         <li>Transmission lines provide guided pathways...</li>
//       </ul>

//       ---

//       Generate the complete HTML content now.
//       `;


//         const aiResult = await generateNotesAiModel.generateContent(PROMPT);
//         const aiResp = await aiResult.response.text();

//         await db.insert(CHAPTER_NOTES_TABLE).values({
//           chapterId: index + 1,
//           courseId: course?.courseId,
//           notes: aiResp,
//         });
//       }

//       return "Notes generation complete";
//     });

//     // Step 2: Update course status
//     await step.run("Update Course Status to Ready", async () => {
//       await db
//         .update(STUDY_MATERIAL_TABLE)
//         .set({ status: "Ready" })
//         .where(eq(STUDY_MATERIAL_TABLE.courseId, course?.courseId));
//       return "Success";
//     });

//     return { success: true, notesResult };
//   }
// );


// ------------------------------------------Good working function------------
// 

// export const GenerateNotes = inngest.createFunction(
//   { id: "generate-notes" },
//   { event: "notes.generate" },
//   async ({ event, step }) => {
//     const { course, courseId } = event.data;

//     console.log("🎯 Starting notes generation for course:", courseId);

//     // Step 1: Get chapters from the course outline
//     const chapters = course?.chapters || [];
//     if (chapters.length === 0) {
//       console.warn("⚠️ No chapters found in course layout!");
//       return { message: "No chapters found" };
//     }

//     // Step 2: Iterate through chapters
//     for (let i = 0; i < chapters.length; i++) {
//       const chapter = chapters[i];

//       const PROMPT = `
//       You are a professional educational content generator. Write detailed, structured, and conceptually rich notes in **HTML format** for the given chapter of a course.

//       The content must be suitable for integration in an online learning app and written in a clear, logically organized manner.

//       ---

//       ### 🧭 COURSE CONTEXT
//       - **Category:** ${course?.courseType}  (exam, job, coding, prep, or practice)
//       - **Topic:** ${course?.topic}
//       - **Difficulty Level:** ${course?.difficultyLevel}
//       - **Course Title:** ${course?.courseLayout?.course_summary?.title}
//       - **Course Description:** ${course?.courseLayout?.course_summary?.description}
//       - **Total Estimated Time:** ${course?.courseLayout?.course_summary?.estimated_total_time}

//       ---

//       ### 📘 CHAPTER DETAILS
//       - **Chapter Title:** ${chapter?.title}
//       - **Chapter Summary:** ${chapter?.summary}
//       - **Estimated Study Time:** ${chapter?.estimated_time}
//       - **Topics in this Chapter:**
//       ${chapter?.topics?.map((t, i) => `${i + 1}. ${t}`).join("\n")}

//       ---

//       ### 🧩 INSTRUCTIONS
//       1. Generate full educational content for this chapter covering **every listed topic**.
//       2. Output must be in **pure HTML** (no <html>, <head>, <body>, or <title> tags).
//       3. Use these formatting rules:
//          - <h2> → Chapter title  
//          - <h3> → Topic titles  
//          - <p> → Explanations  
//          - <ul>/<li> → Bullet points  
//          - <b> or <i> → Highlight important terms  
//          - <pre><code>...</code></pre> → Use for equations or coding examples (if applicable)
//       4. Maintain a consistent academic tone depending on **category**:
//          - **exam:** concise theory, definitions, formulas, and typical problem types.  
//          - **job:** practical insights, interview-style explanations, and examples.  
//          - **coding:** algorithmic explanations, syntax, and performance notes.  
//          - **prep:** guided conceptual flow with short takeaways after each topic.  
//          - **practice:** interactive tone with “Try This” and “Key Insight” style examples.
//       5. Match the **depth** of content to the difficulty:
//          - *Easy* → focus on fundamentals and clear explanations.  
//          - *Moderate* → include moderate derivations, examples, and connections.  
//          - *Hard* → cover deep theory, derivations, and edge-case analysis.
//       6. End with a short **“Chapter Recap”** section summarizing the key points.

//       ---

//       ### 🧠 OUTPUT EXAMPLE STRUCTURE

//       <h2>Foundations: EM Waves and Transmission Lines</h2>
//       <p>Understanding electromagnetic wave behavior...</p>

//       <h3>1. Review of Maxwells Equations</h3>
//       <p>Maxwells equations form the cornerstone...</p>

//       <ul>
//         <li>Gausss Law</li>
//         <li>Faradays Law</li>
//         <li>Ampères Circuital Law</li>
//       </ul>

//       <h3>2. Uniform Plane Waves</h3>
//       <p>Plane waves propagate through free space...</p>

//       <h3>Chapter Recap</h3>
//       <ul>
//         <li>Maxwells equations form the theoretical base...</li>
//         <li>Transmission lines provide guided pathways...</li>
//       </ul>

//       ---

//       Generate the complete HTML content now, but **output it as plain text**
//       Do not set any response MIME type to text/html.
//       Just return the HTML code as text, not as an HTML document.
      
//       `;

//       // Step 3: Check for existing notes to avoid duplicates
//       const existing = await db
//         .select()
//         .from(CHAPTER_NOTES_TABLE)
//         .where(
//           and(
//             eq(CHAPTER_NOTES_TABLE.courseId, courseId),
//             eq(CHAPTER_NOTES_TABLE.chapterId, i + 1)
//           )
//         );

//       if (existing.length === 0) {
//         // Step 4: Generate notes via AI
//         const aiResponse = await step.run(`Generate notes for Chapter ${i + 1}`, async () => {
//           const result = await generateNotesAiModel.generateContent(PROMPT);
//           const text = await result.response.text();
//           return text;
//         });

//         // Step 5: Save notes to DB
//         await db.insert(CHAPTER_NOTES_TABLE).values({
//           courseId,
//           chapterId: i + 1,
//           notes: aiResponse,
//         });

//         console.log(`✅ Saved notes for Chapter ${i + 1}`);
//       } else {
//         console.log(`⚠️ Skipping Chapter ${i + 1}, notes already exist`);
//       }

//       // Optional: delay to avoid rate limit
//       await new Promise((r) => setTimeout(r, 2000));
//     }

//     // Step 6: Update course status
//     await step.run("Update Course Status", async () => {
//       await db
//         .update(STUDY_MATERIAL_TABLE)
//         .set({ status: "Ready" })
//         .where(eq(STUDY_MATERIAL_TABLE.id, courseId));
//     });

//     console.log("🚀 All notes generated and saved successfully.");
//     return { message: "Notes generation complete" };
//   }
// );


// ---------------------------------------------------Optimized version for better speed-------------

export const GenerateNotes = inngest.createFunction(
  { id: "generate-notes" },
  { event: "notes.generate" },
  async ({ event, step }) => {
    const { course, courseId } = event.data;

    console.log("🎯 Starting notes generation for course:", courseId);

    const chapters = course?.chapters || [];
    if (chapters.length === 0) {
      console.warn("⚠️ No chapters found in course layout!");
      return { message: "No chapters found" };
    }

    // ✅ Step 1: Fetch all existing notes once
    const existingNotes = await db
      .select({
        chapterId: CHAPTER_NOTES_TABLE.chapterId,
      })
      .from(CHAPTER_NOTES_TABLE)
      .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

    const existingChapterIds = new Set(existingNotes.map((n) => n.chapterId));

    // ✅ Step 2: Filter only chapters that need generation
    const missingChapters = chapters
      .map((chapter, index) => ({ ...chapter, index }))
      .filter((ch) => !existingChapterIds.has(ch.index + 1));

    if (missingChapters.length === 0) {
      console.log("⚠️ All chapters already have notes.");
      await db
        .update(STUDY_MATERIAL_TABLE)
        .set({ status: "Ready" })
        .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId));//|-----yahape change(.id->courseId)
      return { message: "All chapters already have notes." };
    }

    console.log(`🧩 Generating notes for ${missingChapters.length} missing chapters...`);

    // ✅ Step 3: Generate notes sequentially but without unnecessary DB rechecks
    for (const chapter of missingChapters) {
      const i = chapter.index;

      const PROMPT = `
      You are a professional educational content generator. Write detailed, structured, and conceptually rich notes in **HTML format** for the given chapter of a course.

      The content must be suitable for integration in an online learning app and written in a clear, logically organized manner.

      ---

      ### 🧭 COURSE CONTEXT
      - **Category:** ${course?.courseType}  (exam, job, coding, prep, or practice)
      - **Topic:** ${course?.topic}
      - **Difficulty Level:** ${course?.difficultyLevel}
      - **Course Title:** ${course?.courseLayout?.course_summary?.title}
      - **Course Description:** ${course?.courseLayout?.course_summary?.description}
      - **Total Estimated Time:** ${course?.courseLayout?.course_summary?.estimated_total_time}

      ---

      ### 📘 CHAPTER DETAILS
      - **Chapter Title:** ${chapter?.title}
      - **Chapter Summary:** ${chapter?.summary}
      - **Chapter Emoji:** Generate **one single emoji** that best represents the *theme and subject* of this chapter.  
        


      - **Estimated Study Time:** ${chapter?.estimated_time}
      - **Topics in this Chapter:**
      ${chapter?.topics?.map((t, i) => `${i + 1}. ${t}`).join("\n")}

      ---

      ### 🧩 INSTRUCTIONS
      1. Generate full educational content for this chapter covering **every listed topic**.
      2. Output must be in **pure HTML** (no <html>, <head>, <body>, or <title> tags).
      3. Use these formatting rules:
         - <h2> → Chapter title  
         - <h3> → Topic titles  
         - <p> → Explanations  
         - <ul>/<li> → Bullet points  
         - <b> or <i> → Highlight important terms  
         - <pre><code>...</code></pre> → Use for equations or coding examples (if applicable)
      4. Maintain a consistent academic tone depending on **category**:
         - **exam:** concise theory, definitions, formulas, and typical problem types.  
         - **job:** practical insights, interview-style explanations, and examples.  
         - **coding:** algorithmic explanations, syntax, and performance notes.  
         - **prep:** guided conceptual flow with short takeaways after each topic.  
         - **practice:** interactive tone with “Try This” and “Key Insight” style examples.
      5. Match the **depth** of content to the difficulty:
         - *Easy* → focus on fundamentals and clear explanations.  
         - *Moderate* → include moderate derivations, examples, and connections.  
         - *Hard* → cover deep theory, derivations, and edge-case analysis.
      6. End with a short **“Chapter Recap”** section summarizing the key points.

      ---

      ### 🧠 OUTPUT EXAMPLE STRUCTURE

      <h2>Foundations: EM Waves and Transmission Lines</h2>
      <p>Understanding electromagnetic wave behavior...</p>

      <h3>1. Review of Maxwells Equations</h3>
      <p>Maxwells equations form the cornerstone...</p>

      <ul>
        <li>Gausss Law</li>
        <li>Faradays Law</li>
        <li>Ampères Circuital Law</li>
      </ul>

      <h3>2. Uniform Plane Waves</h3>
      <p>Plane waves propagate through free space...</p>

      <h3>Chapter Recap</h3>
      <ul>
        <li>Maxwells equations form the theoretical base...</li>
        <li>Transmission lines provide guided pathways...</li>
      </ul>

      ---

      Generate the complete HTML content now, but **output it as plain text**
      Do not set any response MIME type to text/html.
      Just return the HTML code as text, not as an HTML document.
      `;

      const aiResponse = await step.run(`Generate notes for Chapter ${i + 1}`, async () => {
        const result = await generateNotesAiModel.generateContent(PROMPT);
        return await result.response.text();
      });

      await db.insert(CHAPTER_NOTES_TABLE).values({
        courseId:courseId,//---yaha pe change kiya maine(phle->courseId,)
        chapterId: i + 1,
        notes: aiResponse,
      });

      console.log(`✅ Saved notes for Chapter ${i + 1}`);
    }

    // ✅ Step 4: Update course status once at the end
    await step.run("Update Course Status", async () => {
      await db
        .update(STUDY_MATERIAL_TABLE)
        .set({ status: "Ready" })
        .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId)); //|---- ya pe bhi change kiya (phle->.where(eq(STUDY_MATERIAL_TABLE.id, courseId));)
    });

    console.log("🚀 All notes generated and saved successfully.");
    return { message: "Notes generation complete" };
  }
);
