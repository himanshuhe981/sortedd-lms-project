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







"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotesPage() {
  const { courseId } = useParams();
  const [notes, setNotes] = useState([]);
  const [index, setIndex] = useState(0);
  const contentRef = useRef(null);
  const [activeHeadingId, setActiveHeadingId] = useState(null);
  const observerRef = useRef(null);
  const [showTop, setShowTop] = useState(false);
  const [readStatus, setReadStatus] = useState({});

  // Fetch notes
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await axios.post("/api/study-type", {
          courseId,
          studyType: "notes",
        });
        const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
        if (!cancelled) setNotes(data);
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

  // Inject IDs + "Mark topic as read" after each heading section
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
      const base = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const id = `${index}-${base || "heading"}-${i}`;
      h.id = id;

      // Create a container div below each heading’s content to insert the button later
      const section = document.createElement("div");
      section.className = "topic-end-marker mt-4 flex justify-end";
      const btn = document.createElement("button");
      btn.className =
        "topic-mark-btn text-sm text-gray-600 hover:text-green-600 transition-colors";
      btn.textContent = "Mark topic as read ✓";
      btn.addEventListener("click", (ev) => {
        ev.preventDefault();
        window.dispatchEvent(
          new CustomEvent("notes_toggle_topic", { detail: { chapter: index, id } })
        );
        btn.classList.add("text-green-600");
      });
      section.appendChild(btn);
      // Insert button after the heading's next sibling content or at the end
      let next = h.nextElementSibling;
      while (next && !["H2", "H3"].includes(next.tagName)) {
        next = next.nextElementSibling;
      }
      if (next) h.parentNode.insertBefore(section, next);
      else h.parentNode.appendChild(section);
    });

    // Highlight on scroll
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

  // Event listener for mark topic
  useEffect(() => {
    const handler = (e) => {
      const { chapter, id } = e.detail || {};
      if (chapter == null || !id) return;
      toggleTopicRead(chapter, id);
    };
    window.addEventListener("notes_toggle_topic", handler);
    return () => window.removeEventListener("notes_toggle_topic", handler);
  }, [readStatus]);

  // Scroll button
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      ids.push(`${chapterIdx}-${slug || "heading"}-${count}`);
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
    }
  };

  const onSidebarClick = (chapterIdx, id) => toggleTopicRead(chapterIdx, id);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <div className="max-w-[1400px] mx-auto flex gap-6 px-4 md:px-8 py-8">
        {/* Sidebar */}
        <aside className="hidden md:flex md:w-80 flex-col sticky top-6 h-[80vh] self-start bg-white rounded-xl border border-gray-100 p-5 shadow-sm overflow-y-auto">
          <div className="mb-4">
            <div className="text-xs text-gray-500 mb-1">Progress</div>
            <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
              <div
                style={{ width: `${globalProgressPct}%` }}
                className="h-full bg-green-400 transition-all"
              />
            </div>
            <div className="text-xs text-gray-500 mt-1">{globalProgressPct}% read</div>
          </div>

          <hr className="my-4 border-gray-100" />

          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 mb-3">
              <span>📚</span> Chapter Topics
            </div>

            <ul className="space-y-1">
              {sidebarHeadings.map((h) => {
                const isActive = activeHeadingId === h.id;
                const isRead = !!readStatus[index]?.[h.id];
                return (
                  <li
                    key={h.id}
                    onClick={() => scrollToHeading(h.id)}
                    className={`cursor-pointer transition-all rounded-md px-3 py-2 text-sm ${
                      isActive
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : isRead
                        ? "bg-green-50 text-green-700"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{h.text}</span>
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          onSidebarClick(index, h.id);
                        }}
                        className={`text-xs ${
                          isRead
                            ? "text-green-700 font-medium"
                            : "text-gray-400 hover:text-green-500"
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
              <div className="mt-4">
                <button
                  onClick={() => markChapterAsRead(index)}
                  className="w-full text-sm py-2 rounded-md bg-gradient-to-r from-green-500 to-green-600 text-white font-medium hover:opacity-90 transition"
                >
                  Mark entire chapter as read ✓
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-500">Reading</div>
              <div className="text-2xl font-bold text-gray-800">
                {currentNote?.title || `Chapter ${chapterNum}`}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Chapter {chapterNum} of {totalChapters}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIndex(Math.max(0, index - 1))}
                disabled={index === 0}
              >
                ← Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIndex(Math.min(notes.length - 1, index + 1))}
                disabled={index >= notes.length - 1}
              >
                Next →
              </Button>
            </div>
          </div>

          <article
            className="prose max-w-none prose-headings:text-blue-700 leading-relaxed text-gray-800 bg-white p-8 rounded-xl shadow-sm"
            style={{ maxWidth: "900px" }}
          >
            <div ref={contentRef} />
            {sidebarHeadings.length > 0 && (
              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => markChapterAsRead(index)}
                  className="px-4 py-2 rounded-md text-sm bg-green-500 hover:bg-green-600 text-white transition"
                >
                  Mark chapter as read ✓
                </button>
              </div>
            )}
          </article>
        </main>
      </div>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed right-6 bottom-6 z-50 bg-white border border-gray-200 rounded-full p-3 shadow-lg hover:scale-105 transition-transform"
        >
          ⤴️
        </button>
      )}
    </div>
  );
}



//------------------old-----Chat Gpt Version--------------------------


// ---------Chatgpt version 2 ----

// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import axios from "axios";
// import { useParams } from "next/navigation";

// const ViewNotes = () => {
//   const { courseId } = useParams();
//   const [notes, setNotes] = useState([]);
//   const [stepCount, setStepCount] = useState(0);
//   const [activeHeading, setActiveHeading] = useState(null);
//   const contentRef = useRef(null);

//   // Fetch notes
//   useEffect(() => {
//     const GetNotes = async () => {
//       try {
//         const result = await axios.post("/api/study-type", {
//           courseId: courseId,
//           studyType: "notes",
//         });
//         setNotes(result?.data || []);
//       } catch (err) {
//         console.error("Error fetching notes:", err);
//       }
//     };
//     GetNotes();
//   }, [courseId]);

//   // Highlight active heading on scroll
//   useEffect(() => {
//     if (!contentRef.current) return;
//     const headings = contentRef.current.querySelectorAll("h2, h3");
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries.find((e) => e.isIntersecting);
//         if (visible) setActiveHeading(visible.target.id);
//       },
//       { rootMargin: "-30% 0px -65% 0px", threshold: 0.1 }
//     );
//     headings.forEach((h) => observer.observe(h));
//     return () => observer.disconnect();
//   }, [notes, stepCount]);

//   // Add IDs to headings for linking
//   useEffect(() => {
//     if (!contentRef.current) return;
//     const headings = contentRef.current.querySelectorAll("h2, h3");
//     headings.forEach((h) => {
//       if (!h.id) h.id = h.innerText.toLowerCase().replace(/\s+/g, "-");
//     });
//   }, [notes, stepCount]);

//   if (!notes || notes.length === 0) {
//     return (
//       <div className="flex items-center justify-center h-screen text-gray-500 text-lg">
//         Loading notes...
//       </div>
//     );
//   }

//   return (
//     <div className="flex w-full min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-gray-200 bg-white sticky top-0 h-screen p-5 overflow-y-auto">
//         <h2 className="text-lg font-semibold mb-4 text-gray-800">📚 Topics</h2>
//         <ul className="space-y-2">
//           {notes[stepCount]?.notes
//             ?.match(/<h2[^>]*>(.*?)<\/h2>|<h3[^>]*>(.*?)<\/h3>/g)
//             ?.map((h, i) => {
//               const text = h.replace(/<[^>]*>/g, "");
//               const id = text.toLowerCase().replace(/\s+/g, "-");
//               return (
//                 <li key={i}>
//                   <a
//                     href={`#${id}`}
//                     className={`block px-3 py-2 text-sm rounded-md transition-colors duration-200 ${
//                       activeHeading === id
//                         ? "bg-blue-100 text-blue-700 font-semibold"
//                         : "text-gray-600 hover:bg-gray-100"
//                     }`}
//                   >
//                     {text}
//                   </a>
//                 </li>
//               );
//             })}
//         </ul>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 md:p-10 overflow-y-auto">
//         <div className="max-w-4xl mx-auto prose" ref={contentRef}>
//           {/* Navigation Buttons */}
//           <div className="flex items-center justify-between mb-6">
//             {stepCount !== 0 ? (
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setStepCount(stepCount - 1)}
//               >
//                 ← Previous
//               </Button>
//             ) : (
//               <span />
//             )}
//             {stepCount < notes.length - 1 && (
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setStepCount(stepCount + 1)}
//               >
//                 Next →
//               </Button>
//             )}
//           </div>

//           {/* Actual Notes */}
//           <div
//             className="prose animate-fadeIn"
//             dangerouslySetInnerHTML={{ __html: notes[stepCount].notes }}
//           />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default ViewNotes;


//------------Chatgpt version-3------------------

// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import { Button } from "@/components/ui/button";

// export default function NotesPage() {
//   const { courseId } = useParams();
//   const [notes, setNotes] = useState([]); // array of chapter note objects from API
//   const [index, setIndex] = useState(0); // chapter index in notes array (0-based)
//   const contentRef = useRef(null);
//   const [activeHeadingId, setActiveHeadingId] = useState(null);
//   const observerRef = useRef(null);
//   const [showTop, setShowTop] = useState(false);

//   // fetch notes (same API you already had)
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "notes",
//         });
//         // your API previously returned plain array for notes endpoint, adapt if needed:
//         const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
//         if (!cancelled) setNotes(data);
//       } catch (err) {
//         console.error("Failed to fetch notes", err);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [courseId]);

//   // populate DOM content, add ids to headings, and set up IntersectionObserver
//   useEffect(() => {
//     // cleanup previous observer
//     if (observerRef.current) {
//       observerRef.current.disconnect();
//       observerRef.current = null;
//     }

//     const container = contentRef.current;
//     if (!container) return;
//     container.innerHTML = ""; // clear first

//     const current = notes[index];
//     if (!current) return;

//     // Insert HTML safely (we trust generated HTML from AI + DB)
//     container.innerHTML = current.notes || "";

//     // Find headings and ensure unique ids (include chapter idx to avoid duplicates across chapters)
//     const headings = Array.from(container.querySelectorAll("h2, h3"));

//     headings.forEach((h, i) => {
//       // sanitize text to build id
//       const text = (h.textContent || "heading").trim();
//       const base = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
//       // create unique id using chapter index and heading index
//       const id = `${index}-${base || "heading"}-${i}`;
//       h.id = id;
//       // Add a small anchor link (optional visual)
//       if (!h.querySelector(".anchor-link")) {
//         const a = document.createElement("a");
//         a.className = "anchor-link ml-2 text-sm opacity-0 hover:opacity-100 transition-opacity";
//         a.href = `#${id}`;
//         a.innerHTML = "🔗";
//         h.appendChild(a);
//       }
//     });

//     // IntersectionObserver to highlight visible heading
//     const obs = new IntersectionObserver(
//       (entries) => {
//         // pick the entry nearest the top that's intersecting
//         const visible = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (visible) {
//           setActiveHeadingId(visible.target.id);
//         } else {
//           // optionally clear when none visible
//           // setActiveHeadingId(null);
//         }
//       },
//       { root: null, rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.5] }
//     );

//     headings.forEach((h) => obs.observe(h));
//     observerRef.current = obs;

//     // scroll to top of note content when switching chapter
//     container.scrollTop = 0;
//     window.scrollTo({ top: 0 });

//     return () => {
//       if (observerRef.current) {
//         observerRef.current.disconnect();
//         observerRef.current = null;
//       }
//     };
//   }, [notes, index]);

//   // show back-to-top based on scroll
//   useEffect(() => {
//     const onScroll = () => {
//       const y = window.scrollY || window.pageYOffset;
//       setShowTop(y > 400);
//     };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // helpers: extract title (prefer explicit field, otherwise first h2 inner text)
//   const currentNote = notes[index] || null;
//   const courseTitleFromNote = (() => {
//     if (!currentNote) return null;
//     if (currentNote.title) return currentNote.title; // if you store title in DB
//     // otherwise try to parse first <h2> from notes HTML
//     const html = currentNote.notes || "";
//     const m = html.match(/<h2[^>]*>(.*?)<\/h2>/i);
//     if (m && m[1]) {
//       // strip tags if any inside
//       const stripped = m[1].replace(/<[^>]+>/g, "").trim();
//       return stripped || `Chapter ${currentNote.chapterId || index + 1}`;
//     }
//     // fallback to chapter number
//     return `Chapter ${currentNote.chapterId || index + 1}`;
//   })();

//   // extract headings list for sidebar (text + id built earlier)
//   const sidebarHeadings = (() => {
//     if (!currentNote) return [];
//     // read headings from DOM (they were given ids in effect)
//     try {
//       const container = contentRef.current;
//       if (!container) return [];
//       return Array.from(container.querySelectorAll("h2, h3")).map((h) => ({
//         id: h.id,
//         text: h.textContent.replace("🔗", "").trim(),
//         tag: h.tagName.toLowerCase(),
//       }));
//     } catch (e) {
//       return [];
//     }
//   })();

//   const chapterNum = currentNote?.chapterId ?? index + 1;
//   const totalChapters = notes.length || 1;

//   const progressPct = Math.round(((index + 1) / Math.max(totalChapters, 1)) * 100);

//   const scrollToHeading = (id) => {
//     const el = document.getElementById(id);
//     if (!el) return;
//     // smooth, offset a little for sticky header if any
//     const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
//     window.scrollTo({ top: y, behavior: "smooth" });
//   };

//   // width classes: slightly wider reading area
//   // Tailwind classes used; adapt if you don't have Tailwind (convert to CSS)
//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
//       <div className="max-w-[1400px] mx-auto flex gap-6 px-4 md:px-8 py-8">
//         {/* Sidebar */}
//         <aside className="hidden md:flex md:w-80 flex-col sticky top-6 h-[80vh] self-start bg-white rounded-lg border border-gray-100 p-5 shadow-sm">
//           <div>
//             <div className="flex items-start gap-3">
//               <div className="text-2xl">📘</div>
//               <div>
//                 <div className="text-sm text-gray-500">Untitled Chapter</div>
//                 <div className="text-lg font-semibold mt-1">
//                   {courseTitleFromNote || "Untitled Chapter"}
//                 </div>
//                 <div className="text-xs text-gray-400 mt-1">
//                   Chapter {chapterNum} of {totalChapters}
//                 </div>
//               </div>
//             </div>

//             {/* Progress */}
//             <div className="mt-4">
//               <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
//                 <div
//                   className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all"
//                   style={{ width: `${progressPct}%` }}
//                 />
//               </div>
//               <div className="text-xs text-gray-500 mt-1">{progressPct}% read</div>
//             </div>
//           </div>

//           <hr className="my-4 border-gray-100" />

//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 mb-3">
//               <span>🧭</span> Chapter Topics
//             </div>

//             <nav className="text-sm">
//               {sidebarHeadings.length === 0 ? (
//                 <div className="text-gray-500">No topics detected</div>
//               ) : (
//                 <ul className="space-y-2">
//                   {sidebarHeadings.map((h) => {
//                     const isActive = activeHeadingId === h.id;
//                     return (
//                       <li key={h.id}>
//                         <button
//                           onClick={() => scrollToHeading(h.id)}
//                           className={
//                             "w-full text-left px-3 py-2 rounded-lg transition-colors duration-200 " +
//                             (isActive
//                               ? "bg-blue-50 text-blue-700 font-semibold shadow-sm"
//                               : "text-gray-700 hover:bg-gray-50")
//                           }
//                         >
//                           {h.text}
//                         </button>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               )}
//             </nav>
//           </div>
//         </aside>

//         {/* Main reading area (wider) */}
//         <main className="flex-1">
//           <div className="mb-6 flex items-center justify-between gap-4">
//             <div>
//               <div className="text-sm text-gray-500">Reading</div>
//               <div className="text-2xl font-bold text-gray-800">
//                 {courseTitleFromNote || `Chapter ${chapterNum}`}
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
//             className="prose max-w-none prose-headings:text-blue-700 leading-relaxed text-gray-800 bg-white p-8 rounded-xl shadow-sm"
//             style={{ maxWidth: "900px" }}
//           >
//             {/* real content inserted & managed by effect */}
//             <div ref={contentRef} />
//           </article>
//         </main>
//       </div>

//       {/* floating back to top button */}
//       <div
//         className={`fixed right-6 bottom-6 z-50 transition-opacity ${
//           showTop ? "opacity-100" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         <button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           className="bg-white rounded-full p-3 shadow-lg border border-gray-100 hover:scale-[1.03] transition-transform"
//           aria-label="Back to top"
//         >
//           ⤴️
//         </button>
//       </div>
//     </div>
//   );
// }

// --------------------------------------------------------------------------------------------

// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import { Button } from "@/components/ui/button";

// export default function NotesPage() {
//   const { courseId } = useParams();
//   const [notes, setNotes] = useState([]);
//   const [index, setIndex] = useState(0);
//   const contentRef = useRef(null);
//   const [activeHeadingId, setActiveHeadingId] = useState(null);
//   const observerRef = useRef(null);
//   const [showTop, setShowTop] = useState(false);
//   const [readStatus, setReadStatus] = useState({}); // { chapterIndex: { topicId: true } }

//   // Fetch notes
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "notes",
//         });
//         const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
//         if (!cancelled) setNotes(data);
//       } catch (err) {
//         console.error("Failed to fetch notes", err);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [courseId]);

//   // Populate headings and observer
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
//       const base = text
//         .toLowerCase()
//         .replace(/[^a-z0-9]+/g, "-")
//         .replace(/(^-|-$)/g, "");
//       const id = `${index}-${base || "heading"}-${i}`;
//       h.id = id;
//       if (!h.querySelector(".anchor-link")) {
//         const a = document.createElement("a");
//         a.className =
//           "anchor-link ml-2 text-sm opacity-0 hover:opacity-100 transition-opacity";
//         a.href = `#${id}`;
//         a.innerHTML = "🔗";
//         h.appendChild(a);
//       }
//     });

//     const obs = new IntersectionObserver(
//       (entries) => {
//         const visible = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (visible) {
//           setActiveHeadingId(visible.target.id);
//         }
//       },
//       { root: null, rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.5] }
//     );

//     headings.forEach((h) => obs.observe(h));
//     observerRef.current = obs;

//     window.scrollTo({ top: 0 });
//     return () => {
//       if (observerRef.current) observerRef.current.disconnect();
//     };
//   }, [notes, index]);

//   // Scroll listener for back-to-top
//   useEffect(() => {
//     const onScroll = () => {
//       const y = window.scrollY || window.pageYOffset;
//       setShowTop(y > 400);
//     };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const currentNote = notes[index] || null;
//   const chapterNum = currentNote?.chapterId ?? index + 1;
//   const totalChapters = notes.length || 1;

//   // Extract headings
//   const sidebarHeadings = (() => {
//     if (!currentNote) return [];
//     try {
//       const container = contentRef.current;
//       if (!container) return [];
//       return Array.from(container.querySelectorAll("h2, h3")).map((h) => ({
//         id: h.id,
//         text: h.textContent.replace("🔗", "").trim(),
//         tag: h.tagName.toLowerCase(),
//       }));
//     } catch {
//       return [];
//     }
//   })();

//   const scrollToHeading = (id) => {
//     const el = document.getElementById(id);
//     if (!el) return;
//     const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
//     window.scrollTo({ top: y, behavior: "smooth" });
//   };

//   // MARK AS READ SYSTEM
//   const toggleTopicRead = (chapterIdx, topicId) => {
//     setReadStatus((prev) => {
//       const chapter = prev[chapterIdx] || {};
//       return {
//         ...prev,
//         [chapterIdx]: {
//           ...chapter,
//           [topicId]: !chapter[topicId],
//         },
//       };
//     });
//   };

//   const markChapterAsRead = (chapterIdx, allTopics) => {
//     setReadStatus((prev) => ({
//       ...prev,
//       [chapterIdx]: Object.fromEntries(allTopics.map((t) => [t.id, true])),
//     }));
//   };

//   const totalTopics = notes.reduce(
//     (acc, _, i) => acc + (Object.keys(readStatus[i] || {}).length || 0),
//     0
//   );
//   const readTopics = Object.values(readStatus).reduce(
//     (acc, chapter) => acc + Object.values(chapter).filter(Boolean).length,
//     0
//   );
//   const progressPct =
//     totalTopics > 0 ? Math.round((readTopics / totalTopics) * 100) : 0;

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
//       <div className="max-w-[1400px] mx-auto flex gap-6 px-4 md:px-8 py-8">
//         {/* Sidebar */}
//         <aside className="hidden md:flex md:w-80 flex-col sticky top-6 h-[80vh] self-start bg-white rounded-lg border border-gray-100 p-5 shadow-sm overflow-y-auto">
//           {/* Progress */}
//           <div className="mb-4">
//             <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
//               <div
//                 className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all"
//                 style={{ width: `${progressPct}%` }}
//               />
//             </div>
//             <div className="text-xs text-gray-500 mt-1">{progressPct}% read</div>
//           </div>

//           <hr className="my-4 border-gray-100" />

//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 mb-3">
//               <span>🧭</span> Chapter Topics
//             </div>

//             <nav className="text-sm">
//               {sidebarHeadings.length === 0 ? (
//                 <div className="text-gray-500">No topics detected</div>
//               ) : (
//                 <ul className="space-y-2">
//                   {sidebarHeadings.map((h) => {
//                     const isActive = activeHeadingId === h.id;
//                     const isRead = readStatus[index]?.[h.id];
//                     return (
//                       <li key={h.id} className="flex items-center justify-between">
//                         <button
//                           onClick={() => scrollToHeading(h.id)}
//                           className={
//                             "flex-1 text-left px-3 py-2 rounded-lg transition-colors duration-200 " +
//                             (isActive
//                               ? "bg-blue-50 text-blue-700 font-semibold shadow-sm"
//                               : "text-gray-700 hover:bg-gray-50")
//                           }
//                         >
//                           {h.text}
//                         </button>
//                         <input
//                           type="checkbox"
//                           checked={!!isRead}
//                           onChange={() => toggleTopicRead(index, h.id)}
//                           className="ml-2 accent-blue-600"
//                         />
//                       </li>
//                     );
//                   })}
//                 </ul>
//               )}
//             </nav>
//           </div>
//         </aside>

//         {/* Main Reading Area */}
//         <main className="flex-1">
//           <div className="mb-6 flex items-center justify-between gap-4">
//             <div>
//               <div className="text-sm text-gray-500">Reading</div>
//               <div className="text-2xl font-bold text-gray-800">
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
//             className="prose max-w-none prose-headings:text-blue-700 leading-relaxed text-gray-800 bg-white p-8 rounded-xl shadow-sm"
//             style={{ maxWidth: "900px" }}
//           >
//             <div ref={contentRef} />

//             {sidebarHeadings.length > 0 && (
//               <div className="mt-6 flex justify-end">
//                 <Button
//                   size="sm"
//                   variant="default"
//                   onClick={() => markChapterAsRead(index, sidebarHeadings)}
//                 >
//                   ✅ Mark Chapter as Read
//                 </Button>
//               </div>
//             )}
//           </article>
//         </main>
//       </div>

//       {/* Back to Top Button */}
//       <div
//         className={`fixed right-6 bottom-6 z-50 transition-opacity ${
//           showTop ? "opacity-100" : "opacity-0 pointer-events-none"
//         }`}
//       >
//         <button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           className="bg-white rounded-full p-3 shadow-lg border border-gray-100 hover:scale-[1.03] transition-transform"
//           aria-label="Back to top"
//         >
//           ⤴️
//         </button>
//       </div>
//     </div>
//   );
// }


// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import { Button } from "@/components/ui/button";

// export default function NotesPage() {
//   const { courseId } = useParams();
//   const [notes, setNotes] = useState([]);
//   const [index, setIndex] = useState(0);
//   const contentRef = useRef(null);
//   const [activeHeadingId, setActiveHeadingId] = useState(null);
//   const observerRef = useRef(null);
//   const [showTop, setShowTop] = useState(false);

//   // readStatus: { [chapterIndex]: { [topicId]: true } }
//   const [readStatus, setReadStatus] = useState({});

//   // Fetch notes
//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "notes",
//         });
//         const data = Array.isArray(res.data) ? res.data : res.data?.notes || [];
//         if (!cancelled) setNotes(data);
//       } catch (err) {
//         console.error("Failed to fetch notes", err);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [courseId]);

//   // Utility - count headings in an HTML string
//   const countHeadingsInHTML = (html) => {
//     if (!html) return 0;
//     const matches = html.match(/<h2[^>]*>.*?<\/h2>|<h3[^>]*>.*?<\/h3>/gi);
//     return matches ? matches.length : 0;
//   };

//   // Build content DOM & headings; inject "mark as read" buttons into content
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

//     // Create unique ids for headings and inject small "Mark as read" button
//     const headings = Array.from(container.querySelectorAll("h2, h3"));
//     headings.forEach((h, i) => {
//       const text = (h.textContent || "heading").trim();
//       const base = text
//         .toLowerCase()
//         .replace(/[^a-z0-9]+/g, "-")
//         .replace(/(^-|-$)/g, "");
//       const id = `${index}-${base || "heading"}-${i}`;
//       h.id = id;

//       // Anchor link (small)
//       if (!h.querySelector(".anchor-link")) {
//         const a = document.createElement("a");
//         a.className = "anchor-link ml-2 text-sm opacity-0 hover:opacity-100 transition-opacity";
//         a.href = `#${id}`;
//         a.innerHTML = "🔗";
//         h.appendChild(a);
//       }

//       // Mark-as-read button injected into the content after heading (small inline)
//       if (!h.querySelector(".topic-mark-btn")) {
//         const btn = document.createElement("button");
//         btn.className =
//           "topic-mark-btn ml-3 px-2 py-0.5 rounded-full text-xs border border-gray-200 bg-white hover:bg-gray-50";
//         btn.textContent = "Mark topic read";
//         // dispatch custom event with topic id when clicked
//         btn.addEventListener("click", (ev) => {
//           ev.preventDefault();
//           window.dispatchEvent(new CustomEvent("notes_toggle_topic", { detail: { chapter: index, id } }));
//           btn.classList.add("opacity-70");
//         });
//         h.appendChild(btn);
//       }
//     });

//     // IntersectionObserver to highlight visible heading in sidebar
//     const obs = new IntersectionObserver(
//       (entries) => {
//         const visible = entries
//           .filter((e) => e.isIntersecting)
//           .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
//         if (visible) {
//           setActiveHeadingId(visible.target.id);
//         }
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

//   // Listen for custom event dispatched from injected topic buttons
//   useEffect(() => {
//     const handler = (e) => {
//       const { chapter, id } = e.detail || {};
//       if (chapter == null || !id) return;
//       toggleTopicRead(chapter, id);
//     };
//     window.addEventListener("notes_toggle_topic", handler);
//     return () => window.removeEventListener("notes_toggle_topic", handler);
//   }, [readStatus]);

//   // Back-to-top visibility
//   useEffect(() => {
//     const onScroll = () => {
//       const y = window.scrollY || window.pageYOffset;
//       setShowTop(y > 400);
//     };
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   // ---- Read logic ----
//   // Toggle a single topic's read state
//   const toggleTopicRead = (chapterIdx, topicId) => {
//     setReadStatus((prev) => {
//       const chapter = prev[chapterIdx] ? { ...prev[chapterIdx] } : {};
//       chapter[topicId] = !chapter[topicId];
//       return { ...prev, [chapterIdx]: chapter };
//     });
//   };

//   // Mark all topics in a chapter as read
//   const markChapterAsRead = (chapterIdx) => {
//     // find headings in that chapter's HTML to build ids
//     const html = notes[chapterIdx]?.notes || "";
//     const list = [];
//     const rgx = /<(h2|h3)[^>]*>(.*?)<\/\1>/gi;
//     let m;
//     let counter = 0;
//     while ((m = rgx.exec(html)) !== null) {
//       const inner = m[2].replace(/<[^>]*>/g, "").trim();
//       const slug = inner.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
//       const id = `${chapterIdx}-${slug || "heading"}-${counter}`;
//       list.push(id);
//       counter++;
//     }
//     setReadStatus((prev) => ({
//       ...prev,
//       [chapterIdx]: Object.fromEntries(list.map((id) => [id, true])),
//     }));
//   };

//   // Count total headings across all chapters (used to compute global progress)
//   const totalTopicsAcrossAll = notes.reduce((acc, n) => acc + countHeadingsInHTML(n?.notes || ""), 0);
//   const readTopicsCount = Object.values(readStatus).reduce(
//     (acc, chapter) => acc + (Object.values(chapter || {}).filter(Boolean).length || 0),
//     0
//   );

//   const globalProgressPct = totalTopicsAcrossAll > 0 ? Math.round((readTopicsCount / totalTopicsAcrossAll) * 100) : 0;

//   // Build sidebar headings for current chapter by reading DOM (heads have ids)
//   const getSidebarHeadings = () => {
//     if (!contentRef.current) return [];
//     const nodes = Array.from(contentRef.current.querySelectorAll("h2, h3")).map((h) => ({
//       id: h.id,
//       text: h.textContent.replace("🔗", "").replace("Mark topic read", "").trim(),
//       tag: h.tagName.toLowerCase(),
//     }));
//     return nodes;
//   };

//   const sidebarHeadings = getSidebarHeadings();
//   const currentNote = notes[index] || null;
//   const chapterNum = currentNote?.chapterId ?? index + 1;
//   const totalChapters = notes.length || 1;

//   // scrolling helper
//   const scrollToHeading = (id) => {
//     const el = document.getElementById(id);
//     if (!el) return;
//     const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
//     window.scrollTo({ top: y, behavior: "smooth" });
//   };

//   // UI helper for toggling read when clicking the little pill in sidebar
//   const onSidebarPillClick = (chapterIdx, id) => {
//     toggleTopicRead(chapterIdx, id);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
//       <div className="max-w-[1400px] mx-auto flex gap-6 px-4 md:px-8 py-8">
//         {/* Sidebar */}
//         <aside className="hidden md:flex md:w-80 flex-col sticky top-6 h-[80vh] self-start bg-white rounded-lg border border-gray-100 p-5 shadow-sm overflow-y-auto">
//           <div className="mb-4">
//             <div className="text-xs text-gray-500">Progress</div>
//             <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden mt-2">
//               <div
//                 style={{ width: `${globalProgressPct}%` }}
//                 className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all"
//               />
//             </div>
//             <div className="text-xs text-gray-500 mt-2">{globalProgressPct}% read</div>
//           </div>

//           <hr className="my-4 border-gray-100" />

//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600 mb-3">
//               <span>🧭</span> Chapter Topics
//             </div>

//             <nav className="text-sm">
//               {sidebarHeadings.length === 0 ? (
//                 <div className="text-gray-500">No topics detected</div>
//               ) : (
//                 <ul className="space-y-2">
//                   {sidebarHeadings.map((h) => {
//                     const isActive = activeHeadingId === h.id;
//                     const isRead = !!readStatus[index]?.[h.id];
//                     return (
//                       <li key={h.id} className="flex items-center justify-between">
//                         <button
//                           onClick={() => scrollToHeading(h.id)}
//                           className={
//                             "flex-1 text-left px-3 py-2 rounded-lg transition-colors duration-200 " +
//                             (isActive ? "bg-blue-50 text-blue-700 font-semibold shadow-sm" : "text-gray-700 hover:bg-gray-50")
//                           }
//                         >
//                           {h.text}
//                         </button>
//                         {/* pill read toggle - nicer than checkbox */}
//                         <button
//                           onClick={() => onSidebarPillClick(index, h.id)}
//                           className={
//                             "ml-3 rounded-full px-3 py-1 text-xs font-medium transition " +
//                             (isRead ? "bg-green-100 text-green-800 border border-green-200" : "bg-white text-gray-500 border border-gray-200 hover:bg-gray-50")
//                           }
//                           aria-label={isRead ? "Mark unread" : "Mark read"}
//                         >
//                           {isRead ? "Read ✓" : "Mark"}
//                         </button>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               )}
//             </nav>

//             {/* Mark whole chapter button */}
//             {sidebarHeadings.length > 0 && (
//               <div className="mt-4">
//                 <Button size="sm" variant="default" onClick={() => markChapterAsRead(index)}>
//                   ✅ Mark entire chapter as read
//                 </Button>
//               </div>
//             )}
//           </div>
//         </aside>

//         {/* Main reading area */}
//         <main className="flex-1">
//           <div className="mb-6 flex items-center justify-between gap-4">
//             <div>
//               <div className="text-sm text-gray-500">Reading</div>
//               <div className="text-2xl font-bold text-gray-800">
//                 {currentNote?.title || `Chapter ${chapterNum}`}
//               </div>
//               <div className="text-xs text-gray-400 mt-1">
//                 Chapter {chapterNum} of {totalChapters}
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <Button variant="outline" size="sm" onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0}>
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
//             className="prose max-w-none prose-headings:text-blue-700 leading-relaxed text-gray-800 bg-white p-8 rounded-xl shadow-sm"
//             style={{ maxWidth: "900px" }}
//           >
//             <div ref={contentRef} />

//             {/* Mark chapter button also shown at bottom of article */}
//             {sidebarHeadings.length > 0 && (
//               <div className="mt-6 flex justify-end">
//                 <Button size="sm" variant="default" onClick={() => markChapterAsRead(index)}>
//                   ✅ Mark chapter as read
//                 </Button>
//               </div>
//             )}
//           </article>
//         </main>
//       </div>

//       {/* Back to top button */}
//       <div className={`fixed right-6 bottom-6 z-50 transition-opacity ${showTop ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
//         <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="bg-white rounded-full p-3 shadow-lg border border-gray-100 hover:scale-[1.03] transition-transform" aria-label="Back to top">
//           ⤴️
//         </button>
//       </div>
//     </div>
//   );
// }








