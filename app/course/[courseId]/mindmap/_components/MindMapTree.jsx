// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useState } from "react";

// export default function MindMapTree({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   return (
//     <div className="space-y-4">
//       {sections.map((section, i) => (
//         <SectionCard key={i} section={section} isNeon={isNeon} />
//       ))}
//     </div>
//   );
// }

// function SectionCard({ section, isNeon }) {
//   const [open, setOpen] = useState(true);

//   return (
//     <motion.div
//       layout
//       className={`rounded-xl border p-5 cursor-pointer transition ${
//         isNeon ? "border-white/10 bg-white/5 hover:bg-white/10" : "bg-white border-gray-200 hover:shadow-md"
//       }`}
//       onClick={() => setOpen((v) => !v)}
//     >
//       <motion.h3 layout className={`text-xl font-semibold ${isNeon ? "text-cyan-300" : "text-indigo-700"}`}>
//         {section.title}
//       </motion.h3>

//       <AnimatePresence>
//         {open && (
//           <motion.ul
//             initial={{ opacity: 0, y: -4 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -4 }}
//             className="mt-3 grid md:grid-cols-2 gap-2"
//           >
//             {(section.subtopics ?? []).map((t, idx) => (
//               <motion.li
//                 key={idx}
//                 whileHover={{ scale: 1.02 }}
//                 className={`rounded-lg px-3 py-2 text-sm ${
//                   isNeon
//                     ? "bg-cyan-500/10 border border-cyan-400/20 text-cyan-100"
//                     : "bg-indigo-50 border border-indigo-200 text-gray-700"
//                 }`}
//               >
//                 {t}
//               </motion.li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }


//-----------------------------



// "use client";

// export default function MindMapTree({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   return (
//     <div className="space-y-6">
//       {sections.map((sec, i) => (
//         <div key={i}>
//           <div className={`text-xl font-bold ${isNeon ? "text-[#a7f3d0]" : "text-[#111827]"}`}>
//             {sec.title}
//           </div>
//           <div className="mt-2 flex flex-wrap gap-2">
//             {(sec.subtopics ?? []).map((s, j) => (
//               <span
//                 key={j}
//                 className={`px-3 py-1 rounded-full text-sm ${
//                   isNeon ? "bg-[#22c55e]/25 text-[#d1fae5]" : "bg-[#fde68a] text-[#111827]"
//                 }`}
//               >
//                 {s}
//               </span>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// "use client";

// export default function MindMapTree({ data, theme }) {
//   const isNeon = theme === "neon";
//   const sections = data?.mindmap ?? [];

//   return (
//     <div className="space-y-8">
//       {sections.map((sec, i) => (
//         <div key={i}>
//           <div className={`text-xl md:text-2xl font-extrabold ${isNeon ? "text-[#bbf7d0]" : "text-[#111827]"}`}>
//             {sec.title}
//           </div>
//           <div className="mt-3 flex flex-wrap gap-2">
//             {(sec.subtopics ?? []).map((s, j) => (
//               <span
//                 key={j}
//                 className={`px-3 py-1 rounded-full text-sm ${
//                   isNeon ? "bg-[#18d860]/25 text-[#d1fae5]" : "bg-[#d1f4a8] text-[#0b0f19]"
//                 }`}
//               >
//                 {s}
//               </span>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

//------------------------------

"use client";

export default function MindMapTree({ data, theme }) {
  const isNeon = theme === "neon";
  const sections = data?.mindmap ?? [];

  return (
    <div className="space-y-8">
      {sections.map((sec, i) => (
        <div key={i}>
          <div className={`text-xl md:text-2xl font-extrabold ${isNeon ? "text-[#bbf7d0]" : "text-[#111827]"}`}>
            {sec.title}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {(sec.subtopics ?? []).map((s, j) => (
              <span
                key={j}
                className={`px-3 py-1 rounded-full text-sm ${isNeon ? "bg-[#18d860]/25 text-[#d1fae5]" : "bg-[#d1f4a8] text-[#0b0f19]"}`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

