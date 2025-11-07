import { inngest } from "./client";
import { db } from "@/configs/db";
import { CHAPTER_NOTES_TABLE, STUDY_MATERIAL_TABLE, STUDY_TYPE_CONTENT_TABLE } from "@/configs/schema";
import { generateNotesAiModel ,GenerateStudyTypeContentAiModel} from "@/configs/AiModel"; // ✅ we’ll make this next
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
You are a professional educational content generator. Write detailed, structured, and visually refined notes in **clean semantic HTML format** for the given chapter of a course.

Your output will be integrated into a learning platform. It must look polished, consistent, and readable — like the digital equivalent of a well-designed textbook. Use balanced structure, spacing, and semantic HTML tags for clarity and elegance.

---

### 🧭 COURSE CONTEXT
- **Category:** ${course?.courseType} (exam, job, coding, prep, or practice)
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
1. Generate **comprehensive educational content** for this chapter covering **every listed topic**.
2. Output must be in **pure HTML only** (no <html>, <head>, or <body> tags).
3. Follow these **HTML structure and style rules** for beautiful rendering:
   - <h2> → Chapter title (prepend the generated emoji)
   - <h3> → Topic titles and subtopics
   - <p> → Paragraphs for clear explanations (1 idea per paragraph)
   - <ul>/<li> → Bulleted lists for concepts, facts, or steps
   - <b> or <i> → Highlight key terms, formulas, or definitions
   - <blockquote> → Use for “Key Insight”, “Tip”, or “Remember” sections
   - <pre><code class="language-${course?.courseType === "coding" ? "js" : "plaintext"}">...</code></pre> → For equations, code, or syntax (include language if relevant)
   - <code>...</code> → For short inline code or formula fragments
   - <hr> → Separate large sections or conceptual breaks
4. Maintain an **appropriate tone** based on course type:
   - **exam:** Theoretical, definition-focused, with short examples and formula boxes.
   - **job:** Real-world applications, Q&A insights, and scenario-based examples.
   - **coding:** Algorithm logic, snippets, performance notes, and time complexity.
   - **prep:** Step-by-step flow, conceptual scaffolding, and takeaway after topics.
   - **practice:** Interactive vibe with “Try This” and “Quick Insight” boxes.
5. Adapt **depth** to difficulty level:
   - *Easy* → Focus on intuitive understanding and analogies.
   - *Moderate* → Balance between explanation and applied context.
   - *Hard* → Include derivations, exceptions, edge cases, and expert commentary.
6. End with a distinct **“📜 Chapter Recap”** summarizing the most essential points using short bullets or a compact paragraph.

---

### ✨ PRESENTATION & VISUAL GUIDELINES
- Keep indentation, line breaks, and structure consistent.
- Do not wrap entire content in additional <div> containers.
- Space out sections logically to enhance readability.
- You may include subtle hints such as:
  - <p><i>Tip:</i> Review this before solving numerical problems.</p>
  - <p><i>Key Insight:</i> This idea often forms the base for advanced concepts.</p>
- For coding-related chapters, always use:
  <pre><code class="language-js">...</code></pre>
  For non-coding contexts (math, science, etc.), use:
  <pre><code class="language-plaintext">...</code></pre>

---

### 🧠 OUTPUT EXAMPLE STRUCTURE

<h2>⚡ Foundations: Electromagnetic Theory</h2>
<p>This chapter introduces the principles governing electromagnetic fields and waves...</p>

<h3>1. Maxwell’s Equations</h3>
<p><b>Maxwell’s Equations</b> describe how electric and magnetic fields interact...</p>
<ul>
  <li><b>Gauss’s Law:</b> Electric flux through a surface is proportional to enclosed charge.</li>
  <li><b>Faraday’s Law:</b> A changing magnetic field induces an EMF.</li>
  <li><b>Ampère-Maxwell Law:</b> Magnetic fields relate to current and changing electric fields.</li>
</ul>

<blockquote><i>Key Insight:</i> Maxwell unified electricity and magnetism into a consistent theoretical framework.</blockquote>

<h3>2. Plane Wave Propagation</h3>
<p>Electromagnetic plane waves describe uniform field propagation through free space...</p>
<pre><code class="language-plaintext">E = E₀ * e^(jωt - βz)</code></pre>

<hr>

<h3>📜 Chapter Recap</h3>
<ul>
  <li>Maxwell’s equations define the foundation of EM theory.</li>
  <li>Plane waves simplify the study of propagation in uniform media.</li>
</ul>

---

Generate the **complete HTML** now — fully formatted, clean, and ready for direct rendering.  
Do **not** set MIME type or wrap the content; just output the HTML code as plain text.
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



// --------------------------------------------------ChatGpt version Working good-------------------------

async function extractTextFromModelResult(result) {
  // Try the shape you provided first:
  try {
    const candidateText =
      result?.response?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (typeof candidateText === "string" && candidateText.trim()) {
      return candidateText;
    }
  } catch (e) {
    // ignore and continue
  }

  // Common alternative shapes:
  if (typeof result === "string") return result;
  if (result?.text) return result.text;
  if (result?.output && Array.isArray(result.output) && result.output[0]) {
    if (typeof result.output[0] === "string") return result.output[0];
    if (result.output[0].content && typeof result.output[0].content === "string")
      return result.output[0].content;
  }
  if (Array.isArray(result?.choices) && result.choices[0]) {
    const c = result.choices[0];
    if (c.message?.content) return c.message.content;
    if (typeof c.text === "string") return c.text;
  }

  // Last resort: stringify
  try {
    return JSON.stringify(result);
  } catch (err) {
    return String(result || "");
  }
}

// attempt to find first JSON array/object inside text and parse it
function parseJsonFromTextMaybe(text) {
  if (!text || typeof text !== "string") return null;
  const trimmed = text.trim();

  // If the entire text is JSON, parse directly
  if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
    try {
      return JSON.parse(trimmed);
    } catch (e) {
      // try substring fallback below
    }
  }

  // Extract first JSON array or object with regex
  // Find first '[' that begins a JSON array and the matching closing ']'
  const arrMatch = trimmed.match(/\[[\s\S]*\]/);
  if (arrMatch) {
    try {
      return JSON.parse(arrMatch[0]);
    } catch (e) {
      // fall through
    }
  }

  // Or find first '{...}' object block (less likely for array-of-cards)
  const objMatch = trimmed.match(/\{[\s\S]*\}/);
  if (objMatch) {
    try {
      return JSON.parse(objMatch[0]);
    } catch (e) {
      // give up
    }
  }

  // If no parse possible return null
  return null;
}

export const GenerateStudyTypeContent = inngest.createFunction(
  { id: "Generate Study Type Content" },
  { event: "studyType.content" },

  async ({ event, step }) => {
    const { studyType, prompt, courseId, recordId } = event.data ?? {};

    // 1) Call model (wrapped safely)
    const rawModelResult = await step.run("Call AI model", async () => {
      // prefer a .generate or .generateContent method depending on your wrapper
      if (typeof GenerateStudyTypeContentAiModel.generate === "function") {
        return await GenerateStudyTypeContentAiModel.generate({ input: prompt });
      }
      if (typeof GenerateStudyTypeContentAiModel.generateContent === "function") {
        return await GenerateStudyTypeContentAiModel.generateContent(prompt);
      }
      if (typeof GenerateStudyTypeContentAiModel.call === "function") {
        return await GenerateStudyTypeContentAiModel.call(prompt);
      }
      throw new Error("AI model wrapper does not expose a known generation method");
    });

    // 2) Extract text from model result
    const candidateText = await extractTextFromModelResult(rawModelResult);
    await step.run("Log model preview", async () => {
      console.log("Model text preview (first 800 chars):", (candidateText || "").slice(0, 800));
      return "logged";
    });

    // 3) Try parsing JSON array/object from candidateText
    let parsed = parseJsonFromTextMaybe(candidateText);

    // If parsing failed, as a last step try to coerce single-line JSON (strip common wrappers)
    if (!parsed && typeof candidateText === "string") {
      // remove leading/trailing code fences or "```json" markers
      const cleaned = candidateText.replace(/```(?:json)?/g, "").trim();
      parsed = parseJsonFromTextMaybe(cleaned);
    }

    // 4) Decide what to save. Prefer parsed (array/object). Otherwise save raw text.
    const contentToSave = parsed ?? candidateText ?? null;

    // 5) Save to DB
    const dbRes = await step.run("Save to DB", async () => {
      try {
        const updated = await db
          .update(STUDY_TYPE_CONTENT_TABLE)
          .set({ content: contentToSave, status: contentToSave ? "Ready" : "Failed" })
          .where(eq(STUDY_TYPE_CONTENT_TABLE.id, recordId))
          .returning();
        return updated;
      } catch (err) {
        console.error("DB update error:", err);
        throw err;
      }
    });

    return { ok: true, saved: Array.isArray(dbRes) ? dbRes[0] : dbRes };
  }
);


//-------------- to improve speed i used this code from gpt---------------------

// import { inngest } from "./client";
// import { db } from "@/configs/db";
// import {
//   CHAPTER_NOTES_TABLE,
//   STUDY_MATERIAL_TABLE,
//   STUDY_TYPE_CONTENT_TABLE,
// } from "@/configs/schema";
// import { eq } from "drizzle-orm";
// import {
//   generateNotesAiModel,
//   GenerateStudyTypeContentAiModel,
// } from "@/configs/AiModel";

// /* ────────────────────────────────────────────────
//    Keep Your Old CreateNewUser (But We Don't Use It)
//    ───────────────────────────────────────────────── */
// export const CreateNewUser = inngest.createFunction(
//   { id: "create-user" },
//   { event: "user.create" },
//   async ({ event }) => {
//     return "User create event bypassed ✅ (Handled manually in /api/create-user)";
//   }
// );

// /* ────────────────────────────────────────────────
//    1) Generate Notes (Optimized: Controlled Parallelism)
//    ───────────────────────────────────────────────── */
// export const GenerateNotes = inngest.createFunction(
//   { id: "generate-notes-optimized" },
//   { event: "notes.generate" },
//   async ({ event }) => {
//     const { course, courseId } = event.data;
//     const chapters = course?.chapters || [];

//     if (!chapters.length) return { message: "No chapters in outline" };

//     // Fetch existing chapter notes
//     const existing = await db
//       .select({ chapterId: CHAPTER_NOTES_TABLE.chapterId })
//       .from(CHAPTER_NOTES_TABLE)
//       .where(eq(CHAPTER_NOTES_TABLE.courseId, courseId));

//     const doneChapters = new Set(existing.map((c) => c.chapterId));

//     // Filter chapters needing generation
//     const toGenerate = chapters.map((c, i) => ({ index: i + 1, c })).filter(
//       (x) => !doneChapters.has(x.index)
//     );

//     if (!toGenerate.length) {
//       await db
//         .update(STUDY_MATERIAL_TABLE)
//         .set({ status: "Ready" })
//         .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId));
//       return { message: "All notes already existed ✅" };
//     }

//     // Concurrency limit to avoid slowdowns
//     const CONCURRENCY = 2;
//     let running = [];

//     const runTask = async ({ index, c }) => {
//       const prompt = `
// Generate HTML-only chapter notes for "${c.title}" covering:
// ${c.topics.map((t, i) => `${i + 1}. ${t}`).join("\n")}
// Return clean <h2>, <h3>, <p>, <ul>, <li> only.`;

//       const result = await generateNotesAiModel.generateContent(prompt);
//       const text = await result.response.text();

//       await db.insert(CHAPTER_NOTES_TABLE).values({
//         chapterId: index,
//         courseId,
//         notes: text,
//       });
//     };

//     for (const chapter of toGenerate) {
//       running.push(runTask(chapter));
//       if (running.length >= CONCURRENCY) {
//         await Promise.race(running);
//         running = running.filter((p) => !p.done);
//       }
//     }

//     await Promise.all(running);

//     await db
//       .update(STUDY_MATERIAL_TABLE)
//       .set({ status: "Ready" })
//       .where(eq(STUDY_MATERIAL_TABLE.courseId, courseId));

//     return { message: `Notes generated for ${toGenerate.length} chapters ✅` };
//   }
// );

// /* ────────────────────────────────────────────────
//    Helper functions for extracting + parsing JSON output
//    ───────────────────────────────────────────────── */
// function extractText(modelResult) {
//   try {
//     return (
//       modelResult?.response?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       modelResult?.text ||
//       JSON.stringify(modelResult)
//     );
//   } catch {
//     return String(modelResult);
//   }
// }

// function parseJsonMaybe(text) {
//   try {
//     return JSON.parse(text);
//   } catch {
//     try {
//       const match = text.match(/\[[\s\S]*\]|\{[\s\S]*\}/);
//       return match ? JSON.parse(match[0]) : text;
//     } catch {
//       return text;
//     }
//   }
// }

// /* ────────────────────────────────────────────────
//    2) Generate Flashcards, Quiz, Mindmap (Optimized)
//    ───────────────────────────────────────────────── */
// export const GenerateStudyTypeContent = inngest.createFunction(
//   { id: "study-type-generate-optimized" },
//   { event: "studyType.content" },
//   async ({ event }) => {
//     const { prompt, recordId } = event.data;

//     const ai = await GenerateStudyTypeContentAiModel.generateContent(prompt);
//     const text = extractText(ai);
//     const parsed = parseJsonMaybe(text);

//     await db
//       .update(STUDY_TYPE_CONTENT_TABLE)
//       .set({ content: parsed, status: parsed ? "Ready" : "Failed" })
//       .where(eq(STUDY_TYPE_CONTENT_TABLE.id, recordId));

//     return { ok: true, recordId };
//   }
// );
