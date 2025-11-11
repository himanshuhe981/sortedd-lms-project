//---------------------mu Version works fine----(as in tutorial)--------------------


// 'use client'
// import { Button } from '@/components/ui/button';
// import axios from 'axios'
// import { useParams } from 'next/navigation';
// import React, { useEffect, useState } from 'react'


// function ViewNotes() {

//   const {courseId}=useParams();
//   const [notes,setNotes]=useState();
//   const [stepCount,setStepCount]=useState(0);

//   useEffect(()=>{
//     GetNotes();
//   },[]);

//   const GetNotes=async()=>{
//     const result=await axios.post('/api/study-type',{
//       courseId:courseId,
//       studyType:'notes'
//     });

//     console.log(result?.data);
//     setNotes(result?.data);
    

//   }
//   return notes&&(
//     <div>
//       <div className='flex gap-5 items-center'>
//         {stepCount!=0&&<Button variant={'outline'} size={'sm'} onClick={()=>setStepCount(stepCount-1)} >Previous</Button>}
//         {notes?.map((item,index)=>(
//           <div key={index} className={`w-full h-2 rounded-full ${index<stepCount?'bg-primary':'bg-gray-200'} `}></div>
//         ))}
//         <Button variant={'outline'} size={'sm'} onClick={()=>setStepCount(stepCount+1)} >Next</Button>
//       </div>
//       <div>
//         <div className="prose"><div dangerouslySetInnerHTML={{__html:notes[stepCount].notes}}/></div>
        
//       </div>
//     </div>
//   )
// }

// export default ViewNotes


//------------------gemini version------------------




// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import Link from "next/link";

// // A debounce helper to avoid spamming the API on every click
// function debounce(func, wait) {
//   let timeout;
//   return function executedFunction(...args) {
//     const later = () => {
//       clearTimeout(timeout);
//       func(...args);
//     };
//     clearTimeout(timeout);
//     timeout = setTimeout(later, wait);
//   };
// }


// export default function NotesPage() {
//   const { courseId } = useParams();
//   const [notes, setNotes] = useState([]);
//   const [index, setIndex] = useState(0); // The *array index* (0, 1, 2...)
//   const contentRef = useRef(null);
//   const [activeHeadingId, setActiveHeadingId] = useState(null);
//   const observerRef = useRef(null);
//   const [showTop, setShowTop] = useState(false);
//   const [readStatus, setReadStatus] = useState({});
  
//   // --- NEW: State to prevent saving on initial load ---
//   const [isInitialized, setIsInitialized] = useState(false);

  
//   // --- 1. FETCH notes and INITIALIZE readStatus ---
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "notes",
//         });
        
//         // IMPORTANT: Your /api/study-type must be updated to
//         // select and return the new 'readStatus' column from the DB
//         const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
        
//         if (!cancelled) {
//           setNotes(data);
          
//           // --- NEW: Initialize state from DB data ---
//           // Creates an object like: { 0: {topic-a: true}, 1: {topic-b: true} }
//           const initialStatus = Object.fromEntries(
//             data.map((note, idx) => [idx, note.readStatus || {}])
//           );
//           setReadStatus(initialStatus);
//           setIsInitialized(true); // Initialization is done
//         }
//       } catch (err) {
//         console.error("Failed to fetch notes", err);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [courseId]);

  
//   // --- (No changes to this useEffect) ---
//   const countHeadingsInHTML = (html) => {
//     if (!html) return 0;
//     const matches = html.match(/<h2[^>]*>.*?<\/h2>|<h3[^>]*>.*?<\/h3>/gi);
//     return matches ? matches.length : 0;
//   };
  
//   // --- (No changes to this useEffect) ---
//   useEffect(() => {
//     if (observerRef.current) {
//       observerRef.current.disconnect();
//       observerRef.current = null;
//     }
//     const container = contentRef.current;
//     if (!container) return;
//     container.innerHTML = "";
//     const current = notes[index];
//     if (!current) return;
//     container.innerHTML = current.notes || "";
//     const headings = Array.from(container.querySelectorAll("h2, h3"));
//     headings.forEach((h, i) => {
//       const text = (h.textContent || "heading").trim();
//       const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
//       const id = `${index}-${base || "heading"}-${i}`;
//       h.id = id;
//       const section = document.createElement("div");
//       section.className = "topic-end-marker mt-4 flex justify-end";
//       const btn = document.createElement("button");
//       btn.className = "topic-mark-btn text-sm text-gray-600 hover:text-[#BCE94C] transition-colors";
//       btn.textContent = "Mark topic as read ✓";
//       btn.addEventListener("click", (ev) => {
//         ev.preventDefault();
//         window.dispatchEvent(
//           new CustomEvent("notes_toggle_topic", { detail: { chapter: index, id } })
//         );
//         btn.classList.add("text-[#BCE94C]");
//       });
//       section.appendChild(btn);
//       let next = h.nextElementSibling;
//       while (next && !["H2", "H3"].includes(next.tagName)) {
//         next = next.nextElementSibling;
//       }
//       if (next) h.parentNode.insertBefore(section, next);
//       else h.parentNode.appendChild(section);
//     });
//     const obs = new IntersectionObserver(
//       (entries) => {
//         const visible = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (visible) setActiveHeadingId(visible.target.id);
//       },
//       { root: null, rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.5] }
//     );
//     headings.forEach((h) => obs.observe(h));
//     observerRef.current = obs;
//     window.scrollTo({ top: 0, behavior: "auto" });
//     return () => {
//       if (observerRef.current) observerRef.current.disconnect();
//       observerRef.current = null;
//     };
//   }, [notes, index]);

//   // --- (No changes to this useEffect) ---
//   useEffect(() => {
//     const handler = (e) => {
//       const { chapter, id } = e.detail || {};
//       if (chapter == null || !id) return;
//       toggleTopicRead(chapter, id);
//     };
//     window.addEventListener("notes_toggle_topic", handler);
//     return () => window.removeEventListener("notes_toggle_topic", handler);
//   }, [readStatus]); // Important: re-bind handler if readStatus changes

//   // --- (No changes to this useEffect) ---
//   useEffect(() => {
//     const onScroll = () => setShowTop(window.scrollY > 400);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

  
//   // --- 2. SAVE progress logic ---

//   // This function is called when 'readStatus' changes
//   const saveProgress = async () => {
//     if (!notes[index] || !isInitialized) return; // Not ready to save

//     // 1. Get status for the CURRENT chapter
//     const currentChapterId = notes[index].chapterId; // The real DB chapter ID
//     const currentChapterReadStatus = readStatus[index] || {};

//     // 2. Calculate GLOBAL progress (you already had this logic)
//     const totalTopics = notes.reduce((a, n) => a + countHeadingsInHTML(n?.notes || ""), 0);
//     const readCount = Object.values(readStatus).reduce(
//       (a, ch) => a + Object.values(ch || {}).filter(Boolean).length,
//       0
//     );
//     const globalProgressPct = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;
    
//     // 3. Send all data to the new API
//     try {
//       await axios.post('/api/notes-progress', {
//         courseId: courseId,
//         chapterId: currentChapterId,
//         readStatus: currentChapterReadStatus, // The JSON for this chapter
//         globalProgress: globalProgressPct       // The new total %
//       });
//     } catch (error) {
//       console.error("Failed to save progress:", error);
//     }
//   };

//   // --- 3. Auto-save on change ---
//   // We debounce this so if the user clicks 5 topics quickly,
//   // it only saves once, 1.5 seconds after the LAST click.
//   const debouncedSaveProgress = useRef(debounce(saveProgress, 1500)).current;

//   useEffect(() => {
//     // Only save if it's not the initial load
//     if (isInitialized) {
//       debouncedSaveProgress();
//     }
//   }, [readStatus, index, isInitialized]); // Run when status or chapter changes


//   // --- Read/Mark logic (This now triggers the save effect) ---
//   const toggleTopicRead = (chapterIdx, topicId) => {
//     setReadStatus((prev) => {
//       const chapter = prev[chapterIdx] ? { ...prev[chapterIdx] } : {};
//       chapter[topicId] = !chapter[topicId];
//       return { ...prev, [chapterIdx]: chapter };
//     });
//   };

//   const markChapterAsRead = (chapterIdx) => {
//     const html = notes[chapterIdx]?.notes || "";
//     const ids = [];
//     const rgx = /<(h2|h3)[^>]*>(.*?)<\/\1>/gi;
//     let m, count = 0;
//     while ((m = rgx.exec(html)) !== null) {
//       const inner = m[2].replace(/<[^>]*>/g, "").trim();
//       const slug = inner.toLowerCase().replace(/[^a-z0-g]+/g, "-").replace(/(^-|-$)/g, "");
//       ids.push(`${index}-${slug || "heading"}-${count}`);
//       count++;
//     }
//     setReadStatus((prev) => ({
//       ...prev,
//       [chapterIdx]: Object.fromEntries(ids.map((id) => [id, true])),
//     }));
//   };

  
//   // --- Calculations (No change) ---
//   const totalTopics = notes.reduce((a, n) => a + countHeadingsInHTML(n?.notes || ""), 0);
//   const readCount = Object.values(readStatus).reduce(
//     (a, ch) => a + Object.values(ch || {}).filter(Boolean).length,
//     0
//   );
//   const globalProgressPct = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;

//   const getSidebarHeadings = () => {
//     if (!contentRef.current) return [];
//     return Array.from(contentRef.current.querySelectorAll("h2, h3")).map((h) => ({
//       id: h.id,
//       text: h.textContent.replace("Mark topic as read ✓", "").trim(),
//       tag: h.tagName.toLowerCase(),
//     }));
//   };

//   const sidebarHeadings = getSidebarHeadings();
//   const currentNote = notes[index] || {};
//   const chapterNum = currentNote?.chapterId ?? index + 1;
//   const totalChapters = notes.length || 1;

//   const scrollToHeading = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
//       window.scrollTo({ top: y, behavior: "smooth" });
//     }
//   };

//   const onSidebarClick = (chapterIdx, id) => toggleTopicRead(chapterIdx, id);
  
//   const allTopicsInChapter = sidebarHeadings.length;
//   const readTopicsInChapter = Object.values(readStatus[index] || {}).filter(Boolean).length;
//   const isChapterComplete = allTopicsInChapter > 0 && allTopicsInChapter === readTopicsInChapter;
  
  
//   // --- JSX (Unchanged from our last version) ---
//   return (
//     <div className="text-black font-sans">
//       <div className="flex flex-col lg:flex-row gap-8">
//         {/* --- STICKY SIDEBAR --- */}
//         <aside className="hidden md:flex md:w-80 flex-col sticky top-10 h-fit max-h-[85vh] self-start bg-white rounded-xl border border-gray-200 p-5 shadow-sm overflow-y-auto">
//           <div className="mb-4">
//             <div className="text-xs text-gray-600 mb-1">Progress</div>
//             <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
//               <div
//                 style={{ width: `${globalProgressPct}%` }}
//                 className="h-full bg-[#BCE94C] transition-all"
//               />
//             </div>
//             <div className="text-xs text-gray-600 mt-1">{globalProgressPct}% read</div>
//           </div>
//           <hr className="my-4 border-gray-100" />
//           <div>
//             <div className="flex items-center gap-2 text-sm font-bold text-black mb-3">
//               <span>📚</span> Chapter Topics
//             </div>
//             <ul className="space-y-1">
//               {sidebarHeadings.map((h) => {
//                 const isActive = activeHeadingId === h.id;
//                 const isRead = !!readStatus[index]?.[h.id];
//                 return (
//                   <li
//                     key={h.id}
//                     onClick={() => scrollToHeading(h.id)}
//                     className={`cursor-pointer transition-all rounded-md px-3 py-2 text-sm ${
//                       isActive
//                         ? "bg-[#BCE94C] text-black font-semibold shadow-md"
//                         : isRead
//                         ? "bg-gray-100 text-gray-500"
//                         : "hover:bg-gray-100 text-black"
//                     }`}
//                   >
//                     <div className="flex justify-between items-center">
//                       <span>{h.text}</span>
//                       <span
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           onSidebarClick(index, h.id);
//                         }}
//                         className={`text-xs ${
//                           isRead
//                             ? "text-green-600 font-medium"
//                             : "text-gray-400 hover:text-green-600"
//                         } transition-colors`}
//                       >
//                         {isRead ? "✓ Read" : "Mark"}
//                       </span>
//                     </div>
//                   </li>
//                 );
//               })}
//             </ul>
//             {sidebarHeadings.length > 0 && (
//               <div className="mt-4">
//                 <button
//                   onClick={() => markChapterAsRead(index)}
//                   disabled={isChapterComplete}
//                   className={`w-full text-sm py-2 rounded-md font-medium transition ${
//                     isChapterComplete
//                       ? 'bg-[#BCE94C] text-black'
//                       : 'bg-black text-white hover:bg-gray-800'
//                   }`}
//                 >
//                   {isChapterComplete ? 'Chapter Complete ✓' : 'Mark entire chapter as read ✓'}
//                 </button>
//               </div>
//             )}
//           </div>
//         </aside>

//         {/* --- MAIN CONTENT --- */}
//         <main className="flex-1 w-full lg:w-[70%]">
//           <div className="mb-6 flex items-center justify-between ">
//             <div>
//               <div className="text-sm text-gray-500">Reading</div>
//               <div className="text-2xl font-bold text-black">
//                 {currentNote?.title || `Chapter ${chapterNum}`}
//               </div>
//               <div className="text-xs text-gray-400 mt-1">
//                 Chapter {chapterNum} of {totalChapters}
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setIndex(Math.max(0, index - 1))}
//                 disabled={index === 0}
//               >
//                 ← Prev
//               </Button>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setIndex(Math.min(notes.length - 1, index + 1))}
//                 disabled={index >= notes.length - 1}
//               >
//                 Next →
//               </Button>
//             </div>
//           </div>
//           <article
//             className="prose max-w-none leading-relaxed text-gray-900 bg-white p-8 lg:p-12 rounded-xl shadow-sm"
//             style={{ maxWidth: "900px" }}
//           >
//             <div ref={contentRef} />
//             {sidebarHeadings.length > 0 && (
//               <div className="mt-8 flex justify-end">
//                 <button
//                   onClick={() => markChapterAsRead(index)}
//                   disabled={isChapterComplete}
//                   className={`px-4 py-2 rounded-md text-sm font-medium transition ${
//                     isChapterComplete
//                       ? 'bg-[#BCE94C] text-black'
//                       : 'bg-black text-white hover:bg-gray-800'
//                   }`}
//                 >
//                   {isChapterComplete ? 'Chapter Complete ✓' : 'Mark chapter as read ✓'}
//                 </button>
//               </div>
//             )}
//           </article>
//         </main>
//       </div>

//       {/* --- Back to Top --- */}
//       {showTop && (
//         <button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           className="fixed right-10 bottom-10 z-50 bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:scale-105 transition-transform"
//         >
//           ⤴️
//         </button>
//       )}
//       <Link href={`/course/${courseId}`}><Button variant={'outline'} className={' fixed left-36 bottom-10 z-50 border-2 border-black'}>Go back</Button></Link>
//     </div>
//   );
// }

//-----------responsive version  -------------------------



"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";

// A debounce helper to avoid spamming the API on every click
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export default function NotesPage() {
  const { courseId } = useParams();
  const [notes, setNotes] = useState([]);
  const [index, setIndex] = useState(0);
  const contentRef = useRef(null);
  const [activeHeadingId, setActiveHeadingId] = useState(null);
  const observerRef = useRef(null);
  const [showTop, setShowTop] = useState(false);
  const [readStatus, setReadStatus] = useState({});
  const [isInitialized, setIsInitialized] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Fetch notes and initialize readStatus
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await axios.post("/api/study-type", {
          courseId,
          studyType: "notes",
        });
        
        const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
        
        if (!cancelled) {
          setNotes(data);
          const initialStatus = Object.fromEntries(
            data.map((note, idx) => [idx, note.readStatus || {}])
          );
          setReadStatus(initialStatus);
          setIsInitialized(true);
        }
      } catch (err) {
        console.error("Failed to fetch notes", err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [courseId]);

  const countHeadingsInHTML = (html) => {
    if (!html) return 0;
    const matches = html.match(/<h2[^>]*>.*?<\/h2>|<h3[^>]*>.*?<\/h3>/gi);
    return matches ? matches.length : 0;
  };

  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
    const container = contentRef.current;
    if (!container) return;
    container.innerHTML = "";
    const current = notes[index];
    if (!current) return;
    container.innerHTML = current.notes || "";
    const headings = Array.from(container.querySelectorAll("h2, h3"));
    headings.forEach((h, i) => {
      const text = (h.textContent || "heading").trim();
      const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const id = `${index}-${base || "heading"}-${i}`;
      h.id = id;
      const section = document.createElement("div");
      section.className = "topic-end-marker mt-4 flex justify-end";
      const btn = document.createElement("button");
      btn.className = "topic-mark-btn text-sm text-gray-600 hover:text-[#BCE94C] transition-colors";
      btn.textContent = "Mark topic as read ✓";
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        window.dispatchEvent(
          new CustomEvent("notes_toggle_topic", { detail: { chapter: index, id } })
        );
        btn.classList.add("text-[#BCE94C]");
      });
      section.appendChild(btn);
      let next = h.nextElementSibling;
      while (next && !["H2", "H3"].includes(next.tagName)) {
        next = next.nextElementSibling;
      }
      if (next) h.parentNode.insertBefore(section, next);
      else h.parentNode.appendChild(section);
    });
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHeadingId(visible.target.id);
      },
      { root: null, rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.5] }
    );
    headings.forEach((h) => obs.observe(h));
    observerRef.current = obs;
    window.scrollTo({ top: 0, behavior: "auto" });
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = null;
    };
  }, [notes, index]);

  useEffect(() => {
    const handler = (e) => {
      const { chapter, id } = e.detail || {};
      if (chapter == null || !id) return;
      toggleTopicRead(chapter, id);
    };
    window.addEventListener("notes_toggle_topic", handler);
    return () => window.removeEventListener("notes_toggle_topic", handler);
  }, [readStatus]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const saveProgress = async () => {
    if (!notes[index] || !isInitialized) return;
    const currentChapterId = notes[index].chapterId;
    const currentChapterReadStatus = readStatus[index] || {};
    const totalTopics = notes.reduce((a, n) => a + countHeadingsInHTML(n?.notes || ""), 0);
    const readCount = Object.values(readStatus).reduce(
      (a, ch) => a + Object.values(ch || {}).filter(Boolean).length,
      0
    );
    const globalProgressPct = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;
    
    try {
      await axios.post('/api/notes-progress', {
        courseId: courseId,
        chapterId: currentChapterId,
        readStatus: currentChapterReadStatus,
        globalProgress: globalProgressPct
      });
    } catch (error) {
      console.error("Failed to save progress:", error);
    }
  };

  const debouncedSaveProgress = useRef(debounce(saveProgress, 1500)).current;

  useEffect(() => {
    if (isInitialized) {
      debouncedSaveProgress();
    }
  }, [readStatus, index, isInitialized]);

  const toggleTopicRead = (chapterIdx, topicId) => {
    setReadStatus((prev) => {
      const chapter = prev[chapterIdx] ? { ...prev[chapterIdx] } : {};
      chapter[topicId] = !chapter[topicId];
      return { ...prev, [chapterIdx]: chapter };
    });
  };

  const markChapterAsRead = (chapterIdx) => {
    const html = notes[chapterIdx]?.notes || "";
    const ids = [];
    const rgx = /<(h2|h3)[^>]*>(.*?)<\/\1>/gi;
    let m, count = 0;
    while ((m = rgx.exec(html)) !== null) {
      const inner = m[2].replace(/<[^>]*>/g, "").trim();
      const slug = inner.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      ids.push(`${index}-${slug || "heading"}-${count}`);
      count++;
    }
    setReadStatus((prev) => ({
      ...prev,
      [chapterIdx]: Object.fromEntries(ids.map((id) => [id, true])),
    }));
  };

  const totalTopics = notes.reduce((a, n) => a + countHeadingsInHTML(n?.notes || ""), 0);
  const readCount = Object.values(readStatus).reduce(
    (a, ch) => a + Object.values(ch || {}).filter(Boolean).length,
    0
  );
  const globalProgressPct = totalTopics ? Math.round((readCount / totalTopics) * 100) : 0;

  const getSidebarHeadings = () => {
    if (!contentRef.current) return [];
    return Array.from(contentRef.current.querySelectorAll("h2, h3")).map((h) => ({
      id: h.id,
      text: h.textContent.replace("Mark topic as read ✓", "").trim(),
      tag: h.tagName.toLowerCase(),
    }));
  };

  const sidebarHeadings = getSidebarHeadings();
  const currentNote = notes[index] || {};
  const chapterNum = currentNote?.chapterId ?? index + 1;
  const totalChapters = notes.length || 1;

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileSidebarOpen(false);
    }
  };

  const onSidebarClick = (chapterIdx, id) => toggleTopicRead(chapterIdx, id);
  
  const allTopicsInChapter = sidebarHeadings.length;
  const readTopicsInChapter = Object.values(readStatus[index] || {}).filter(Boolean).length;
  const isChapterComplete = allTopicsInChapter > 0 && allTopicsInChapter === readTopicsInChapter;

  return (
    <div className="text-black font-sans min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 p-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="p-2 rounded-lg border border-gray-300 hover:border-[#BCE94C] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div>
              <div className="text-xs text-gray-500">Chapter {chapterNum} of {totalChapters}</div>
              <div className="text-sm font-semibold text-black line-clamp-1">
                {currentNote?.title || `Chapter ${chapterNum}`}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIndex(Math.max(0, index - 1))}
              disabled={index === 0}
              className="h-8 px-3 text-xs"
            >
              ←
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIndex(Math.min(notes.length - 1, index + 1))}
              disabled={index >= notes.length - 1}
              className="h-8 px-3 text-xs"
            >
              →
            </Button>
          </div>
        </div>
        
        {/* Mobile Progress Bar */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progress</span>
            <span>{globalProgressPct}% read</span>
          </div>
          <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
            <div
              style={{ width: `${globalProgressPct}%` }}
              className="h-full bg-[#BCE94C] transition-all"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 max-w-7xl mx-auto p-4 lg:p-6">
        {/* Mobile Sidebar Overlay */}
        {mobileSidebarOpen && (
          <>
            <div 
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <aside className="lg:hidden fixed left-0 top-0 h-full w-80 bg-white z-50 overflow-y-auto border-r border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-black">Chapter Topics</h3>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <ul className="space-y-2">
                {sidebarHeadings.map((h) => {
                  const isActive = activeHeadingId === h.id;
                  const isRead = !!readStatus[index]?.[h.id];
                  return (
                    <li
                      key={h.id}
                      onClick={() => scrollToHeading(h.id)}
                      className={`cursor-pointer transition-all rounded-lg px-4 py-3 ${
                        isActive
                          ? "bg-[#BCE94C] text-black font-semibold shadow-md"
                          : isRead
                          ? "bg-gray-100 text-gray-600"
                          : "hover:bg-gray-100 text-black"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm flex-1 pr-2">{h.text}</span>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            onSidebarClick(index, h.id);
                          }}
                          className={`text-xs whitespace-nowrap ${
                            isRead
                              ? "text-green-600 font-medium"
                              : "text-gray-400 hover:text-green-600"
                          } transition-colors`}
                        >
                          {isRead ? "✓ Read" : "Mark"}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
              
              {sidebarHeadings.length > 0 && (
                <div className="mt-6">
                  <button
                    onClick={() => {
                      markChapterAsRead(index);
                      setMobileSidebarOpen(false);
                    }}
                    disabled={isChapterComplete}
                    className={`w-full py-3 rounded-lg font-medium transition ${
                      isChapterComplete
                        ? 'bg-[#BCE94C] text-black'
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                  >
                    {isChapterComplete ? 'Chapter Complete ✓' : 'Mark Chapter as Read'}
                  </button>
                </div>
              )}
            </aside>
          </>
        )}

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-80 flex-col sticky top-6 h-fit max-h-[85vh] self-start bg-white rounded-xl border border-gray-200 p-6 shadow-sm overflow-y-auto">
          <div className="mb-6">
            <div className="text-sm text-gray-600 mb-2 font-medium">Course Progress</div>
            <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
              <div
                style={{ width: `${globalProgressPct}%` }}
                className="h-full bg-[#BCE94C] transition-all"
              />
            </div>
            <div className="text-sm text-gray-600 mt-2">{globalProgressPct}% completed</div>
          </div>
          
          <hr className="my-4 border-gray-100" />
          
          <div>
            <div className="flex items-center gap-3 text-base font-bold text-black mb-4">
              <span>📚</span> Chapter Topics
            </div>
            <ul className="space-y-2">
              {sidebarHeadings.map((h) => {
                const isActive = activeHeadingId === h.id;
                const isRead = !!readStatus[index]?.[h.id];
                return (
                  <li
                    key={h.id}
                    onClick={() => scrollToHeading(h.id)}
                    className={`cursor-pointer transition-all rounded-lg px-4 py-3 ${
                      isActive
                        ? "bg-[#BCE94C] text-black font-semibold shadow-md"
                        : isRead
                        ? "bg-gray-100 text-gray-600"
                        : "hover:bg-gray-100 text-black"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm flex-1 pr-2">{h.text}</span>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onSidebarClick(index, h.id);
                        }}
                        className={`text-xs whitespace-nowrap ${
                          isRead
                            ? "text-green-600 font-medium"
                            : "text-gray-400 hover:text-green-600"
                        } transition-colors`}
                      >
                        {isRead ? "✓ Read" : "Mark"}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
            
            {sidebarHeadings.length > 0 && (
              <div className="mt-6">
                <button
                  onClick={() => markChapterAsRead(index)}
                  disabled={isChapterComplete}
                  className={`w-full py-3 rounded-lg font-medium transition ${
                    isChapterComplete
                      ? 'bg-[#BCE94C] text-black'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {isChapterComplete ? 'Chapter Complete ✓' : 'Mark Entire Chapter as Read'}
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full lg:w-[70%]">
          {/* Desktop Header */}
          <div className="hidden lg:block mb-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500 uppercase tracking-wide font-medium">Currently Reading</div>
                <div className="text-3xl font-bold text-black mt-1">
                  {currentNote?.title || `Chapter ${chapterNum}`}
                </div>
                <div className="text-sm text-gray-400 mt-2">
                  Chapter {chapterNum} of {totalChapters} • {readTopicsInChapter}/{allTopicsInChapter} topics completed
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIndex(Math.max(0, index - 1))}
                  disabled={index === 0}
                  className="border-2 border-black hover:border-[#BCE94C] hover:text-[#BCE94C] transition-colors"
                >
                  ← Previous
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIndex(Math.min(notes.length - 1, index + 1))}
                  disabled={index >= notes.length - 1}
                  className="border-2 border-black hover:border-[#BCE94C] hover:text-[#BCE94C] transition-colors"
                >
                  Next →
                </Button>
              </div>
            </div>
          </div>

          {/* Content Article */}
          <article
            className="prose prose-lg max-w-none leading-relaxed text-gray-900 bg-white p-6 lg:p-8 xl:p-12 rounded-xl shadow-sm border border-gray-200"
            style={{ maxWidth: "none" }}
          >
            <div ref={contentRef} />
            
            {sidebarHeadings.length > 0 && (
              <div className="mt-8 lg:mt-12 flex justify-center lg:justify-end">
                <button
                  onClick={() => markChapterAsRead(index)}
                  disabled={isChapterComplete}
                  className={`px-6 py-3 rounded-lg font-medium transition ${
                    isChapterComplete
                      ? 'bg-[#BCE94C] text-black'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  {isChapterComplete ? '✓ Chapter Complete' : 'Mark Chapter as Complete'}
                </button>
              </div>
            )}
          </article>
        </main>
      </div>

      {/* Floating Action Buttons */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-4 lg:right-8 bottom-20 lg:bottom-8 z-50 bg-white border-2 border-[#BCE94C] rounded-full p-3 shadow-lg hover:scale-105 transition-transform"
        >
          <svg className="w-5 h-5 text-[#BCE94C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
      
      <Link href={`/course/${courseId}`}>
        <Button 
          variant={'outline'} 
          className={'fixed left-4 lg:left-8 bottom-4 lg:bottom-8 z-50 border-2 border-black hover:border-[#BCE94C] hover:text-[#BCE94C] transition-colors bg-white'}
        >
          ← Back to Course
        </Button>
      </Link>
    </div>
  );
}



