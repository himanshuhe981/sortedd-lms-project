// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useState, useMemo } from "react";

// /**
//  * Simple radial layout:
//  * - Center node
//  * - Section nodes on a circle
//  * - Clicking a section expands its subtopic chips around it
//  */
// export default function MindMapRadial({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   const radius = 220; // px from center
//   const center = { x: 0, y: 0 };

//   const positioned = useMemo(() => {
//     const n = sections.length || 1;
//     return sections.map((sec, i) => {
//       const angle = (2 * Math.PI * i) / n;
//       return {
//         ...sec,
//         x: center.x + radius * Math.cos(angle),
//         y: center.y + radius * Math.sin(angle),
//         angle,
//       };
//     });
//   }, [sections]);

//   return (
//     <div className="relative h-[560px] overflow-hidden">
//       <div className="absolute inset-0 flex items-center justify-center">
//         {/* coordinate plane */}
//         <div className="relative" style={{ width: 1, height: 1 }}>
//           <CenterNode isNeon={isNeon} />

//           {positioned.map((sec, i) => (
//             <RadialNode key={i} section={sec} isNeon={isNeon} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// function CenterNode({ isNeon }) {
//   return (
//     <motion.div
//       className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-6 py-4 text-sm font-semibold shadow-lg
//       ${isNeon ? "bg-fuchsia-700/60 text-white ring-2 ring-fuchsia-400/40" : "bg-indigo-600 text-white ring-2 ring-indigo-300/60"}`}
//       style={{ left: 0, top: 0 }}
//       initial={{ scale: 0.8, opacity: 0 }}
//       animate={{ scale: 1, opacity: 1 }}
//     >
//       Mind&nbsp;Map
//     </motion.div>
//   );
// }

// function RadialNode({ section, isNeon }) {
//   const [open, setOpen] = useState(false);
//   const size = 180;

//   return (
//     <>
//       {/* section bubble */}
//       <motion.button
//         onClick={() => setOpen((v) => !v)}
//         className={`absolute rounded-xl p-4 w-[${size}px] max-w-[220px] text-left shadow-md ${
//           isNeon ? "bg-white/8 border border-white/15 text-cyan-100 hover:bg-white/10" : "bg-white border border-gray-200"
//         }`}
//         style={{
//           left: section.x,
//           top: section.y,
//           transform: `translate(-50%, -50%)`,
//           width: size,
//         }}
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//       >
//         <div className={`text-sm font-semibold ${isNeon ? "text-cyan-300" : "text-gray-800"}`}>
//           {section.title}
//         </div>
//         <div className={`text-xs mt-1 ${isNeon ? "text-white/70" : "text-gray-500"}`}>
//           {(section.subtopics ?? []).length} subtopics
//         </div>
//       </motion.button>

//       {/* subtopics around the section */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             {(section.subtopics ?? []).map((s, i, arr) => {
//               const r = 110;
//               const angle = (2 * Math.PI * i) / (arr.length || 1);
//               const x = section.x + r * Math.cos(angle);
//               const y = section.y + r * Math.sin(angle);
//               return (
//                 <motion.div
//                   key={i}
//                   className={`absolute text-xs px-3 py-2 rounded-full shadow-sm ${
//                     isNeon
//                       ? "bg-cyan-500/15 border border-cyan-300/20 text-cyan-100 backdrop-blur"
//                       : "bg-indigo-50 border border-indigo-200 text-gray-700"
//                   }`}
//                   style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
//                   initial={{ scale: 0.75, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   exit={{ scale: 0.75, opacity: 0 }}
//                 >
//                   {s}
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }


//-----------------------

// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";

// /**
//  * Radial map with:
//  * - scrollable container
//  * - drag-to-pan, wheel zoom
//  * - dotted SVG connectors
//  * - flat shapes (no borders/shadows)
//  */
// export default function MindMapRadial({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   // large virtual canvas (so we can pan around)
//   const [scale, setScale] = useState(1);
//   const [offset, setOffset] = useState({ x: 0, y: 0 });
//   const draggingRef = useRef(false);
//   const lastRef = useRef({ x: 0, y: 0 });

//   const wrapperRef = useRef(null);

//   const center = { x: 1200, y: 800 }; // big canvas center
//   const radius = 420;

//   const nodes = useMemo(() => {
//     const n = sections.length || 1;
//     return sections.map((sec, i) => {
//       const a = (2 * Math.PI * i) / n;
//       return {
//         ...sec,
//         x: center.x + radius * Math.cos(a),
//         y: center.y + radius * Math.sin(a),
//         angle: a,
//       };
//     });
//   }, [sections]);

//   // drag to pan
//   useEffect(() => {
//     const el = wrapperRef.current;
//     if (!el) return;

//     const onDown = (e) => {
//       draggingRef.current = true;
//       lastRef.current = { x: e.clientX, y: e.clientY };
//     };
//     const onMove = (e) => {
//       if (!draggingRef.current) return;
//       const dx = e.clientX - lastRef.current.x;
//       const dy = e.clientY - lastRef.current.y;
//       lastRef.current = { x: e.clientX, y: e.clientY };
//       setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
//     };
//     const onUp = () => (draggingRef.current = false);
//     const onWheel = (e) => {
//       e.preventDefault();
//       const delta = -e.deltaY;
//       setScale((s) => {
//         const next = Math.min(2, Math.max(0.6, s + (delta > 0 ? 0.08 : -0.08)));
//         return next;
//       });
//     };

//     el.addEventListener("mousedown", onDown);
//     window.addEventListener("mousemove", onMove);
//     window.addEventListener("mouseup", onUp);
//     el.addEventListener("wheel", onWheel, { passive: false });

//     return () => {
//       el.removeEventListener("mousedown", onDown);
//       window.removeEventListener("mousemove", onMove);
//       window.removeEventListener("mouseup", onUp);
//       el.removeEventListener("wheel", onWheel);
//     };
//   }, []);

//   // size of canvas
//   const W = 2400;
//   const H = 1600;

//   return (
//     <div
//       ref={wrapperRef}
//       className="w-full h-[680px] overflow-auto rounded-2xl"
//       style={{ background: isNeon ? "#0b0f19" : "#ffffff" }}
//     >
//       <div
//         className="relative"
//         style={{
//           width: W,
//           height: H,
//           transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
//           transformOrigin: "0 0",
//           transition: draggingRef.current ? "none" : "transform 0.08s linear",
//         }}
//       >
//         {/* connectors */}
//         <svg
//           width={W}
//           height={H}
//           className="absolute inset-0"
//           style={{ pointerEvents: "none" }}
//         >
//           {/* lines from center to sections */}
//           {nodes.map((n, i) => (
//             <line
//               key={i}
//               x1={center.x}
//               y1={center.y}
//               x2={n.x}
//               y2={n.y}
//               stroke={isNeon ? "rgba(255,255,255,.35)" : "rgba(30,41,59,.35)"}
//               strokeWidth="2"
//               strokeDasharray="4 6"
//             />
//           ))}
//         </svg>

//         {/* center node */}
//         <div
//           className={`absolute -translate-x-1/2 -translate-y-1/2 px-6 py-3 rounded-full font-bold text-sm tracking-wide ${
//             isNeon ? "bg-[#6d28d9] text-white" : "bg-black text-white"
//           }`}
//           style={{ left: center.x, top: center.y }}
//         >
//           Mind Map
//         </div>

//         {/* section nodes + subtopic pills */}
//         {nodes.map((n, idx) => (
//           <SectionNode key={idx} n={n} isNeon={isNeon} />
//         ))}
//       </div>
//     </div>
//   );
// }

// function SectionNode({ n, isNeon }) {
//   const [open, setOpen] = useState(true);
//   const r = 130; // subtopic ring

//   return (
//     <>
//       {/* section */}
//       <button
//         onClick={() => setOpen((v) => !v)}
//         className={`absolute -translate-x-1/2 -translate-y-1/2 px-4 py-3 rounded-2xl text-left ${
//           isNeon ? "bg-white/10 text-white" : "bg-[#eef2ff] text-[#1f2937]"
//         }`}
//         style={{ left: n.x, top: n.y, width: 220 }}
//       >
//         <div className={`text-[15px] font-semibold ${isNeon ? "text-[#a7f3d0]" : "text-[#111827]"}`}>
//           {n.title}
//         </div>
//         <div className={`${isNeon ? "text-white/70" : "text-[#6b7280]"} text-xs`}>
//           {(n.subtopics ?? []).length} subtopics
//         </div>
//       </button>

//       {/* pills */}
//       {open &&
//         (n.subtopics ?? []).map((s, i, arr) => {
//           const a = (2 * Math.PI * i) / (arr.length || 1);
//           const x = n.x + r * Math.cos(a);
//           const y = n.y + r * Math.sin(a);
//           return (
//             <div
//               key={i}
//               className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-[6px] rounded-full text-xs ${
//                 isNeon
//                   ? "bg-[#22c55e]/25 text-[#d1fae5]"
//                   : "bg-[#fef3c7] text-[#1f2937]"
//               }`}
//               style={{ left: x, top: y, whiteSpace: "nowrap" }}
//             >
//               {s}
//             </div>
//           );
//         })}
//     </>
//   );
// }


//------------------------------------

// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";

// export default function MindMapRadial({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   const [scale, setScale] = useState(1);
//   const [offset, setOffset] = useState({ x: 0, y: 0 });
//   const draggingRef = useRef(false);
//   const lastRef = useRef({ x: 0, y: 0 });
//   const wrapRef = useRef(null);

//   const center = { x: 1200, y: 800 };
//   const radius = 420;
//   const W = 2600;
//   const H = 1800;

//   const nodes = useMemo(() => {
//     const n = sections.length || 1;
//     return sections.map((sec, i) => {
//       const a = (2 * Math.PI * i) / n;
//       return {
//         ...sec,
//         x: center.x + radius * Math.cos(a),
//         y: center.y + radius * Math.sin(a),
//         angle: a,
//       };
//     });
//   }, [sections]);

//   // drag to pan + wheel zoom
//   useEffect(() => {
//     const el = wrapRef.current;
//     if (!el) return;
//     const onDown = (e) => { draggingRef.current = true; lastRef.current = { x: e.clientX, y: e.clientY }; };
//     const onMove = (e) => {
//       if (!draggingRef.current) return;
//       const dx = e.clientX - lastRef.current.x;
//       const dy = e.clientY - lastRef.current.y;
//       lastRef.current = { x: e.clientX, y: e.clientY };
//       setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
//     };
//     const onUp = () => (draggingRef.current = false);
//     const onWheel = (e) => {
//       e.preventDefault();
//       const delta = -e.deltaY;
//       setScale((s) => Math.min(2.2, Math.max(0.6, s + (delta > 0 ? 0.08 : -0.08))));
//     };

//     el.addEventListener("mousedown", onDown);
//     window.addEventListener("mousemove", onMove);
//     window.addEventListener("mouseup", onUp);
//     el.addEventListener("wheel", onWheel, { passive: false });

//     return () => {
//       el.removeEventListener("mousedown", onDown);
//       window.removeEventListener("mousemove", onMove);
//       window.removeEventListener("mouseup", onUp);
//       el.removeEventListener("wheel", onWheel);
//     };
//   }, []);

//   const pillClass = isNeon
//     ? "bg-[#18d860]/25 text-[#d1fae5]"
//     : "bg-[#d1f4a8] text-[#0b0f19]";

//   return (
//     <div
//       ref={wrapRef}
//       className="w-full h-[72vh] md:h-[70vh] overflow-auto rounded-2xl"
//       style={{ background: isNeon ? "#0b0f19" : "#ffffff" }}
//     >
//       <div
//         className="relative"
//         style={{
//           width: W,
//           height: H,
//           transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
//           transformOrigin: "0 0",
//           cursor: draggingRef.current ? "grabbing" : "grab",
//         }}
//       >
//         {/* dotted connectors */}
//         <svg width={W} height={H} className="absolute inset-0 pointer-events-none">
//           {nodes.map((n, i) => (
//             <line
//               key={i}
//               x1={center.x}
//               y1={center.y}
//               x2={n.x}
//               y2={n.y}
//               stroke={isNeon ? "rgba(255,255,255,.35)" : "rgba(30,41,59,.35)"}
//               strokeWidth="2"
//               strokeDasharray="4 6"
//             />
//           ))}
//         </svg>

//         {/* center */}
//         <div
//           className={`absolute -translate-x-1/2 -translate-y-1/2 px-6 py-3 rounded-full font-bold text-sm tracking-wide ${
//             isNeon ? "bg-[#6d28d9] text-white" : "bg-black text-white"
//           }`}
//           style={{ left: center.x, top: center.y }}
//         >
//           Mind Map
//         </div>

//         {/* sections + pills */}
//         {nodes.map((n, idx) => (
//           <Node key={idx} n={n} isNeon={isNeon} pillClass={pillClass} />
//         ))}
//       </div>
//     </div>
//   );
// }

// function Node({ n, isNeon, pillClass }) {
//   const [open, setOpen] = useState(true);
//   const ring = 135;

//   return (
//     <>
//       {/* section block (consistent rounded-rect) */}
//       <button
//         onClick={() => setOpen((v) => !v)}
//         className={`absolute -translate-x-1/2 -translate-y-1/2 px-4 py-3 rounded-2xl text-left ${
//           isNeon ? "bg-white/10 text-white" : "bg-[#eef2ff] text-[#1f2937]"
//         }`}
//         style={{ left: n.x, top: n.y, width: 240 }}
//       >
//         <div className={`text-[15px] font-semibold ${isNeon ? "text-[#bbf7d0]" : "text-[#111827]"}`}>
//           {n.title}
//         </div>
//         <div className={`${isNeon ? "text-white/70" : "text-[#6b7280]"} text-xs`}>
//           {(n.subtopics ?? []).length} subtopics
//         </div>
//       </button>

//       {open &&
//         (n.subtopics ?? []).map((s, i, arr) => {
//           const a = (2 * Math.PI * i) / (arr.length || 1);
//           const x = n.x + ring * Math.cos(a);
//           const y = n.y + ring * Math.sin(a);
//           return (
//             <div
//               key={i}
//               className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-[6px] rounded-full text-xs ${pillClass}`}
//               style={{ left: x, top: y, whiteSpace: "nowrap" }}
//             >
//               {s}
//             </div>
//           );
//         })}
//     </>
//   );
// }


"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function MindMapRadial({ data, theme }) {
  const isNeon = theme === "neon";
  const sections = data?.mindmap ?? [];

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });
  const wrapRef = useRef(null);

  const center = { x: 1200, y: 800 };
  const radius = 420;
  const W = 2600;
  const H = 1800;

  const nodes = useMemo(() => {
    const n = sections.length || 1;
    return sections.map((sec, i) => {
      const a = (2 * Math.PI * i) / n;
      return { ...sec, x: center.x + radius * Math.cos(a), y: center.y + radius * Math.sin(a), angle: a };
    });
  }, [sections]);

  // drag to pan + wheel zoom
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onDown = (e) => { draggingRef.current = true; lastRef.current = { x: e.clientX, y: e.clientY }; };
    const onMove = (e) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - lastRef.current.x;
      const dy = e.clientY - lastRef.current.y;
      lastRef.current = { x: e.clientX, y: e.clientY };
      setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
    };
    const onUp = () => (draggingRef.current = false);
    const onWheel = (e) => {
      e.preventDefault();
      setScale((s) => Math.min(2.2, Math.max(0.6, s + (e.deltaY < 0 ? 0.08 : -0.08))));
    };
    el.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  const pillClass = isNeon ? "bg-[#18d860]/25 text-[#d1fae5]" : "bg-[#d1f4a8] text-[#0b0f19]";

  return (
    <div
      ref={wrapRef}
      className="w-full h-[70vh] md:h-[70vh] overflow-auto rounded-2xl"
      style={{ background: isNeon ? "#0b0f19" : "#ffffff" }}
    >
      <div
        className="relative"
        style={{
          width: W, height: H,
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          transformOrigin: "0 0",
          cursor: draggingRef.current ? "grabbing" : "grab",
        }}
      >
        {/* dotted connectors */}
        <svg width={W} height={H} className="absolute inset-0 pointer-events-none">
          {nodes.map((n, i) => (
            <line
              key={i}
              x1={center.x} y1={center.y} x2={n.x} y2={n.y}
              stroke={isNeon ? "rgba(255,255,255,.35)" : "rgba(30,41,59,.35)"}
              strokeWidth="2" strokeDasharray="4 6"
            />
          ))}
        </svg>

        {/* center */}
        <div
          className={`absolute -translate-x-1/2 -translate-y-1/2 px-6 py-3 rounded-full font-bold text-sm tracking-wide ${isNeon ? "bg-[#6d28d9] text-white" : "bg-black text-white"}`}
          style={{ left: center.x, top: center.y }}
        >
          Mind Map
        </div>

        {/* sections + pills */}
        {nodes.map((n, idx) => (
          <Node key={idx} n={n} isNeon={isNeon} pillClass={pillClass} />
        ))}
      </div>
    </div>
  );
}

function Node({ n, isNeon, pillClass }) {
  const [open, setOpen] = useState(true);
  const ring = 135;

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`absolute -translate-x-1/2 -translate-y-1/2 px-4 py-3 rounded-2xl text-left ${isNeon ? "bg-white/10 text-white" : "bg-[#eef2ff] text-[#1f2937]"}`}
        style={{ left: n.x, top: n.y, width: 240 }}
      >
        <div className={`text-[15px] font-semibold ${isNeon ? "text-[#bbf7d0]" : "text-[#111827]"}`}>
          {n.title}
        </div>
        <div className={`${isNeon ? "text-white/70" : "text-[#6b7280]"} text-xs`}>
          {(n.subtopics ?? []).length} subtopics
        </div>
      </button>

      {open &&
        (n.subtopics ?? []).map((s, i, arr) => {
          const a = (2 * Math.PI * i) / (arr.length || 1);
          const x = n.x + ring * Math.cos(a);
          const y = n.y + ring * Math.sin(a);
          return (
            <div
              key={i}
              className={`absolute -translate-x-1/2 -translate-y-1/2 px-3 py-[6px] rounded-full text-xs ${pillClass}`}
              style={{ left: x, top: y, whiteSpace: "nowrap" }}
            >
              {s}
            </div>
          );
        })}
    </>
  );
}
