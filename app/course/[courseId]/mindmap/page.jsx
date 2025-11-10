// import axios from "axios"
// import { useParams } from "next/navigation"
// import React, { useEffect, useState } from "react"

// function MindMap(){

//     const{courseId}=useParams();
//     const[mindMapData,setMindMapData]=useState();

//     useEffect(()=>{
//         GetMindMap();
//     },[]);


//     const GetMindMap = async()=>{
//         const result = await axios.post('/api/study-type',{
//             courseId:courseId,
//             studyType: 'Mindmap',
//         });
//         setMindMapData(result.data)
//     };

//     console.log(mindMapData);
    
// }

//---------------------full working code before dipalying the mindmap data carefully-------------------------

// "use client";
// import axios from "axios";
// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";

// function MindMap() {
//   const { courseId } = useParams();
//   const [mindMapData, setMindMapData] = useState(null);

//   useEffect(() => {
   
//       GetMindMap();
    
//   }, [courseId]);

//   const GetMindMap = async () => {
//     try {
//       const result = await axios.post("/api/study-type", {
//         courseId: courseId,
//         studyType: "Mindmap",
//       });

//       console.log("✅ Mindmap Data Received:", result.data); // <-- SEE RESULT HERE
//       setMindMapData(result.data);
//     } catch (err) {
//       console.log("❌ Error fetching mindmap:", err);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-semibold mb-4">Mind Map</h2>

//       {/* Just showing JSON raw output for now */}
//       <pre className="bg-gray-100 p-3 rounded text-sm">
//         {mindMapData ? JSON.stringify(mindMapData, null, 2) : "Loading..."}
//       </pre>
//     </div>
//   );
// }

// export default MindMap;


//----------------------------

// "use client";

// import axios from "axios";
// import { useParams } from "next/navigation";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import dynamic from "next/dynamic";

// // Components
// import Toolbar from "./_components/Toolbar";
// import MindMapTree from "./_components/MindMapTree";
// import MindMapRadial from "./_components/MindMapRadial";
// import CheatSheet from "./_components/CheatSheet";
// import MemoryGame from "./_components/MemoryGame";

// // lazy import client libs for PDF build size
// const jsPDFPromise = () => import("jspdf");
// const html2canvasPromise = () => import("html2canvas");

// export default function MindMapPage() {
//   const { courseId } = useParams();

//   const [data, setData] = useState(null);          // { mindmap: [...], cheatsheet: [...] }
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState("");
//   const [theme, setTheme] = useState("light");     // "light" | "neon"
//   const [mode, setMode] = useState("tree");        // "tree" | "radial"
//   const [showGame, setShowGame] = useState(false);

//   const exportRef = useRef(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const result = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "Mindmap",
//         });
//         // result.data.content is expected to be { mindmap: [...], cheatsheet: [...] }
//         const content = result?.data?.content ?? result?.data; // safe fallback
//         setData(content);
//       } catch (e) {
//         console.error("❌ Mindmap fetch failed:", e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [courseId]);

//   // filter by search
//   const filtered = useMemo(() => {
//     if (!data) return null;
//     if (!query.trim()) return data;

//     const q = query.toLowerCase();

//     const mindmap = (data.mindmap ?? []).map(sec => {
//       const matchTitle = String(sec.title ?? "").toLowerCase().includes(q);
//       const subtopics = (sec.subtopics ?? []).filter(s => String(s).toLowerCase().includes(q));
//       if (matchTitle || subtopics.length) {
//         return { ...sec, subtopics: subtopics.length ? subtopics : sec.subtopics };
//       }
//       return null;
//     }).filter(Boolean);

//     const cheatsheet = (data.cheatsheet ?? []).filter(item =>
//       String(item.topic ?? "").toLowerCase().includes(q) ||
//       String(item.summary ?? "").toLowerCase().includes(q)
//     );

//     return { mindmap, cheatsheet };
//   }, [data, query]);

//   const handleDownloadPDF = async () => {
//     if (!exportRef.current) return;
//     const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
//       jsPDFPromise(),
//       html2canvasPromise(),
//     ]);
//     const el = exportRef.current;
//     const canvas = await html2canvas(el, { scale: 2, useCORS: true });
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });

//     // fit to width
//     const pageWidth = pdf.internal.pageSize.getWidth();
//     const pageHeight = pdf.internal.pageSize.getHeight();
//     const ratio = canvas.width / canvas.height;
//     const imgWidth = pageWidth - 40;
//     const imgHeight = imgWidth / ratio;

//     let y = 20;
//     if (imgHeight > pageHeight - 40) {
//       // split across pages
//       let h = imgHeight;
//       let srcY = 0;
//       const chunk = (pageHeight - 40) * ratio; // chunk in canvas pixels
//       while (h > 0) {
//         pdf.addImage(imgData, "PNG", 20, 20, imgWidth, imgHeight, undefined, "FAST", 0);
//         h -= (pageHeight - 40);
//         if (h > 0) pdf.addPage();
//         // move canvas window
//         srcY += chunk;
//       }
//     } else {
//       pdf.addImage(imgData, "PNG", 20, y, imgWidth, imgHeight, undefined, "FAST");
//     }

//     pdf.save("mindmap.pdf");
//   };

//   if (loading) {
//     return (
//       <div className="p-6 max-w-5xl mx-auto">
//         <div className="animate-pulse h-8 w-48 rounded bg-gray-200 mb-6" />
//         <div className="grid md:grid-cols-2 gap-4">
//           {[...Array(4)].map((_, i) => (
//             <div key={i} className="h-28 rounded-xl bg-gray-100 animate-pulse" />
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (!data) {
//     return <div className="p-6">No mindmap data.</div>;
//   }

//   return (
//     <div className={`p-6 max-w-5xl mx-auto ${theme === "neon" ? "bg-[#0b0f19] text-gray-100" : ""}`}>
//       <h1 className="text-3xl font-bold mb-4">Mind Map</h1>

//       <Toolbar
//         query={query}
//         setQuery={setQuery}
//         theme={theme}
//         setTheme={setTheme}
//         mode={mode}
//         setMode={setMode}
//         onDownloadPDF={handleDownloadPDF}
//         onStartGame={() => setShowGame(true)}
//       />

//       {/* export area for PDF */}
//       <div ref={exportRef} className="mt-6 space-y-10">
//         {mode === "tree" ? (
//           <MindMapTree data={filtered} theme={theme} />
//         ) : (
//           <MindMapRadial data={filtered} theme={theme} />
//         )}

//         <CheatSheet data={filtered} theme={theme} />
//       </div>

//       {showGame && (
//         <MemoryGame data={filtered} onClose={() => setShowGame(false)} theme={theme} />
//       )}
//     </div>
//   );
// }

//----------------------------------------------------

// "use client";

// import axios from "axios";
// import { useParams } from "next/navigation";
// import React, { useEffect, useMemo, useRef, useState } from "react";
// import dynamic from "next/dynamic";

// import Toolbar from "./_components/Toolbar";
// import MindMapTree from "./_components/MindMapTree";
// import MindMapRadial from "./_components/MindMapRadial";
// import CheatSheet from "./_components/CheatSheet";
// import ExportSnapshot from "./_components/ExportSnapshot";

// // lazy-load libs only when exporting
// const jsPDFPromise = () => import("jspdf");
// const html2canvasPromise = () => import("html2canvas");

// export default function MindMapPage() {
//   const { courseId } = useParams();

//   const [raw, setRaw] = useState(null);    // raw api object
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState("");
//   const [theme, setTheme] = useState("light"); // "light" | "neon"
//   const [mode, setMode] = useState("radial");  // default radial per your screenshot

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", {
//           courseId,
//           studyType: "Mindmap",
//         });
//         const content = res?.data?.content ?? res?.data;
//         setRaw(content);
//       } catch (e) {
//         console.error("❌ Mindmap fetch failed:", e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [courseId]);

//   // search filtering
//   const data = useMemo(() => {
//     if (!raw) return null;
//     if (!query.trim()) return raw;
//     const q = query.toLowerCase();

//     const mindmap = (raw.mindmap ?? [])
//       .map((sec) => {
//         const tMatch = String(sec.title ?? "").toLowerCase().includes(q);
//         const filteredSubs = (sec.subtopics ?? []).filter((s) =>
//           String(s).toLowerCase().includes(q)
//         );
//         if (tMatch || filteredSubs.length) {
//           return { ...sec, subtopics: filteredSubs.length ? filteredSubs : sec.subtopics };
//         }
//         return null;
//       })
//       .filter(Boolean);

//     const cheatsheet = (raw.cheatsheet ?? []).filter(
//       (c) =>
//         String(c.topic ?? "").toLowerCase().includes(q) ||
//         String(c.summary ?? "").toLowerCase().includes(q)
//     );
//     return { mindmap, cheatsheet };
//   }, [raw, query]);

//   // --------- PDF export using a safe snapshot (no modern CSS colors) ----------
//   const handleDownloadPDF = async () => {
//     if (!data) return;
//     const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
//       jsPDFPromise(),
//       html2canvasPromise(),
//     ]);

//     // Render a PDF-safe snapshot offscreen
//     const host = document.createElement("div");
//     host.style.position = "fixed";
//     host.style.left = "-99999px";
//     host.style.top = "0";
//     host.style.width = "794px";   // A4 width @ 72pt/px approx
//     host.style.background = "#ffffff";
//     document.body.appendChild(host);

//     // Render snapshot content
//     const Snapshot = ExportSnapshot;
//     const el = Snapshot({ data }); // returns a React element; but we need DOM
//     // Minimal React rendering without extra packages: create a temporary root
//     const { createRoot } = await import("react-dom/client");
//     const root = createRoot(host);
//     root.render(el);

//     // wait one frame for layout
//     await new Promise((r) => setTimeout(r, 20));

//     const canvas = await html2canvas(host, {
//       backgroundColor: "#ffffff",
//       scale: 2,
//       useCORS: true,
//       logging: false,
//       // IMPORTANT: strip filters & backdrops for safety
//       onclone: (doc) => {
//         const n = doc.querySelector(".pdf-safe");
//         if (n) {
//           n.querySelectorAll("*").forEach((node) => {
//             const s = node.style;
//             s.boxShadow = "none";
//             s.filter = "none";
//             s.backdropFilter = "none";
//           });
//         }
//       },
//     });

//     const img = canvas.toDataURL("image/png");
//     const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
//     const pageW = pdf.internal.pageSize.getWidth();
//     const pageH = pdf.internal.pageSize.getHeight();

//     // fit to width, paginate if needed
//     const imgW = pageW;
//     const imgH = (canvas.height * imgW) / canvas.width;

//     let y = 0;
//     let remain = imgH;
//     while (remain > 0) {
//       pdf.addImage(img, "PNG", 0, y === 0 ? 0 : 0, imgW, imgH, undefined, "FAST");
//       remain -= pageH;
//       if (remain > 0) pdf.addPage();
//       y += pageH;
//     }
//     pdf.save("mindmap.pdf");

//     // cleanup
//     root.unmount();
//     host.remove();
//   };
//   // ---------------------------------------------------------------------------

//   if (loading) {
//     return (
//       <div className="p-6 max-w-6xl mx-auto">
//         <div className="h-9 w-56 bg-gray-200 rounded mb-6 animate-pulse" />
//         <div className="h-[420px] bg-gray-100 rounded-xl animate-pulse" />
//       </div>
//     );
//   }

//   if (!data) return <div className="p-6">No mindmap data.</div>;

//   return (
//     <div className={`p-6 max-w-6xl mx-auto ${theme === "neon" ? "bg-[#0b0f19] text-gray-100" : ""}`}>
//       <h1 className="text-3xl font-black tracking-tight mb-5">Mind Map</h1>

//       <Toolbar
//         query={query}
//         setQuery={setQuery}
//         theme={theme}
//         setTheme={setTheme}
//         mode={mode}
//         setMode={setMode}
//         onDownloadPDF={handleDownloadPDF}
//         onStartGame={() => alert("Coming soon in this view (game kept in previous version).")}
//       />

//       <div className="mt-6 space-y-12">
//         {mode === "radial" ? (
//           <MindMapRadial data={data} theme={theme} />
//         ) : (
//           <MindMapTree data={data} theme={theme} />
//         )}

//         <CheatSheet data={data} theme={theme} />
//       </div>
//     </div>
//   );
// }


//---------------------------------------------------------------

// "use client";

// import axios from "axios";
// import { useParams } from "next/navigation";
// import React, { useEffect, useMemo, useRef, useState } from "react";

// import Toolbar from "./_components/Toolbar";
// import MindMapTree from "./_components/MindMapTree";
// import MindMapRadial from "./_components/MindMapRadial";
// import CheatCards from "./_components/CheatCards";
// import { exportMindmapPdf } from "./_components/exportPdf";

// export default function MindMapPage() {
//   const { courseId } = useParams();

//   const [raw, setRaw] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState("");
//   const [theme, setTheme] = useState("light"); // "light" | "neon"
//   const [mode, setMode] = useState("radial");  // default radial

//   const pageRef = useRef(null);

//   useEffect(() => {
//     (async () => {
//       try {
//         const res = await axios.post("/api/study-type", { courseId, studyType: "Mindmap" });
//         const content = res?.data?.content ?? res?.data;
//         setRaw(content);
//       } catch (e) {
//         console.error("❌ Mindmap fetch failed:", e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [courseId]);

//   const data = useMemo(() => {
//     if (!raw) return null;
//     if (!query.trim()) return raw;
//     const q = query.toLowerCase();

//     const mindmap = (raw.mindmap ?? [])
//       .map((sec) => {
//         const tMatch = String(sec.title ?? "").toLowerCase().includes(q);
//         const subs = (sec.subtopics ?? []).filter((s) => String(s).toLowerCase().includes(q));
//         if (tMatch || subs.length) return { ...sec, subtopics: subs.length ? subs : sec.subtopics };
//         return null;
//       })
//       .filter(Boolean);

//     const cheatsheet = (raw.cheatsheet ?? []).filter(
//       (c) =>
//         String(c.topic ?? "").toLowerCase().includes(q) ||
//         String(c.summary ?? "").toLowerCase().includes(q)
//     );

//     return { mindmap, cheatsheet };
//   }, [raw, query]);

//   const handleDownloadPDF = async () => {
//     if (!data) return;
//     await exportMindmapPdf(data); // jsPDF only (no html2canvas) → fixes lab() error
//   };

//   const toggleFullscreen = async () => {
//     const el = pageRef.current;
//     if (!el) return;
//     if (!document.fullscreenElement) {
//       await el.requestFullscreen?.();
//     } else {
//       await document.exitFullscreen?.();
//     }
//   };

//   if (loading) {
//     return (
//       <div className="p-6 max-w-6xl mx-auto">
//         <div className="h-9 w-56 bg-gray-200 rounded mb-6 animate-pulse" />
//         <div className="h-[420px] bg-gray-100 rounded-xl animate-pulse" />
//       </div>
//     );
//   }

//   if (!data) return <div className="p-6">No mindmap data.</div>;

//   return (
//     <div
//       ref={pageRef}
//       className={`p-0 md:p-6 ${theme === "neon" ? "bg-[#0b0f19] text-gray-100" : "bg-white"} min-h-screen`}
//     >
//       <div className="max-w-[1400px] mx-auto">
//         <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-5">Mind Map</h1>

//         <Toolbar
//           query={query}
//           setQuery={setQuery}
//           theme={theme}
//           setTheme={setTheme}
//           mode={mode}
//           setMode={setMode}
//           onDownloadPDF={handleDownloadPDF}
//           onToggleFull={toggleFullscreen}
//         />

//         <div className="mt-6 space-y-12">
//           {mode === "radial" ? (
//             <MindMapRadial data={data} theme={theme} />
//           ) : (
//             <MindMapTree data={data} theme={theme} />
//           )}

//           <CheatCards data={data} theme={theme} />
//         </div>
//       </div>
//     </div>
//   );
// }

//------------------------------------------


"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";

import Toolbar from "./_components/Toolbar";
import MindMapTree from "./_components/MindMapTree";
import MindMapRadial from "./_components/MindMapRadial";
import CheatCards from "./_components/CheatCards";
import { exportMindmapPdf } from "./_components/exportPdf.js";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function MindMapPage() {
  const { courseId } = useParams();

  const [raw, setRaw] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("light"); // "light" | "neon"
  const [mode, setMode] = useState("radial");  // default radial
  const [isFull, setIsFull] = useState(false);
  

  const pageRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
      //   const res = await axios.post("/api/study-type", { courseId, studyType: "Mindmap" });
      // const content = res?.data?.content ?? res?.data;
      //   setRaw(content);

        const res = await axios.post("/api/study-type", { courseId, studyType: "Mindmap" });

// The result can be shaped two possible ways depending on backend:
// case 1: res.data.content = { mindmap: [...], cheatsheet: [...] }
// case 2: res.data = { mindmap: { content: { mindmap: [...], cheatsheet: [...] } } }

const rawResponse = res?.data?.content ?? res?.data;

// Normalize to final usable object:
const normalized = {
  mindmap: rawResponse?.mindmap?.content?.mindmap ?? rawResponse?.mindmap ?? [],
  cheatsheet: rawResponse?.mindmap?.content?.cheatsheet ?? rawResponse?.cheatsheet ?? [],
};

setRaw(normalized);




      } catch (e) {
        console.error("❌ Mindmap fetch failed:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [courseId]);

  // handle fullscreen state (so we can allow scroll)
  useEffect(() => {
    const onChange = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const data = useMemo(() => {
    if (!raw) return null;
    if (!query.trim()) return raw;
    const q = query.toLowerCase();

    const mindmap = (raw.mindmap ?? [])
      .map((sec) => {
        const tMatch = String(sec.title ?? "").toLowerCase().includes(q);
        const subs = (sec.subtopics ?? []).filter((s) => String(s).toLowerCase().includes(q));
        if (tMatch || subs.length) return { ...sec, subtopics: subs.length ? subs : sec.subtopics };
        return null;
      })
      .filter(Boolean);

    const cheatsheet = (raw.cheatsheet ?? []).filter(
      (c) =>
        String(c.topic ?? "").toLowerCase().includes(q) ||
        String(c.summary ?? "").toLowerCase().includes(q)
    );

    return { mindmap, cheatsheet };
  }, [raw, query]);

  // const handleDownloadPDF = async () => {
  //   if (!data) return;
  //   await exportMindmapPdf(data); // jsPDF only (no html2canvas)
  // };

  const handleDownloadPDF = async () => {
  if (!raw) return;
  await exportMindmapPdf(raw);
};


  const toggleFullscreen = async () => {
    const el = pageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="h-9 w-56 bg-gray-200 rounded mb-6 animate-pulse" />
        <div className="h-[420px] bg-gray-100 rounded-xl animate-pulse" />
      </div>
    );
  }

  if (!data) return <div className="p-6">No mindmap data.</div>;

  return (
    <div
      ref={pageRef}
      className={`${theme === "neon" ? "bg-[#0b0f19] text-gray-100" : "bg-white"} ${isFull ? "h-[100dvh] overflow-auto" : "min-h-screen"} ${isFull ? "p-0" : "p-0 md:p-6"}`}
    >
      <div className={`${isFull ? "max-w-[1800px]" : "max-w-[1400px]"} mx-auto`}>
        <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-5">Mind Map</h1>

        <Toolbar
          query={query}
          setQuery={setQuery}
          theme={theme}
          setTheme={setTheme}
          mode={mode}
          setMode={setMode}
          onDownloadPDF={handleDownloadPDF}
          onToggleFull={toggleFullscreen}
          isFull={isFull}
        />

        <div className="mt-6 space-y-12">
          {mode === "radial" ? (
            <MindMapRadial data={data} theme={theme} />
          ) : (
            <MindMapTree data={data} theme={theme} />
          )}

          <CheatCards data={data} theme={theme} />
        </div>
      </div>
      <Link href={`/course/${courseId}`}><Button variant={'outline'} className={' fixed left-28 bottom-10 z-50 border-2 border-black'}>Go back</Button></Link>
    
    </div>
  );
}
