// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import { useMemo, useState } from "react";

// /**
//  * Imperfect cards via CSS clip-path (top-right cut).
//  * Cards burst out from a central circular "Cheat Cards" node.
//  */
// export default function CheatCards({ data, theme }) {
//   const isNeon = theme === "neon";
//   const cheats = data?.cheatsheet ?? [];
//   const [open, setOpen] = useState(false);

//   const positions = useMemo(() => {
//     // four quadrants around center + fallback grid if > 8
//     const base = [
//       { x: -280, y: -100 }, { x: 0, y: -160 }, { x: 280, y: -100 },  // top arc
//       { x: -320, y:  60 },  { x: 320, y:  60 },                       // mid sides
//       { x: -240, y: 210 },  { x: 0, y: 240 },  { x: 240, y: 210 },    // bottom arc
//     ];
//     return cheats.map((_, i) => base[i % base.length]);
//   }, [cheats.length]);

//   const cardBg = isNeon ? "rgba(255,255,255,0.08)" : "#1118270D"; // very flat
//   const cardTitle = isNeon ? "#bbf7d0" : "#0b0f19";
//   const cardText = isNeon ? "rgba(255,255,255,.85)" : "#374151";
//   const lime = "#18D860"; // greener than before

//   return (
//     <div className="mt-2">
//       <div className="text-2xl md:text-3xl font-black mb-5">Cheat Cards</div>

//       <div className="relative h-[560px] rounded-2xl flex items-center justify-center overflow-hidden"
//            style={{ background: isNeon ? "#0b0f19" : "#ffffff" }}>
//         {/* Center circle trigger */}
//         <motion.button
//           onClick={() => setOpen((v) => !v)}
//           whileTap={{ scale: 0.98 }}
//           className="rounded-full px-8 py-4 font-semibold"
//           style={{
//             background: isNeon ? "#6d28d9" : "#000000",
//             color: "#ffffff",
//           }}
//         >
//           Cheat Cards
//         </motion.button>

//         {/* Cards */}
//         <AnimatePresence>
//           {open &&
//             cheats.map((c, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ x: 0, y: 0, opacity: 0, scale: 0.8 }}
//                 animate={{ x: positions[i]?.x ?? 0, y: positions[i]?.y ?? 0, opacity: 1, scale: 1 }}
//                 exit={{ x: 0, y: 0, opacity: 0, scale: 0.8 }}
//                 transition={{ type: "spring", stiffness: 220, damping: 22, mass: 0.8, delay: i * 0.05 }}
//                 className="absolute"
//               >
//                 <div
//                   className="p-4 w-[290px]"
//                   style={{
//                     background: cardBg,
//                     color: cardText,
//                     clipPath: "polygon(0 0, 88% 0, 100% 14%, 100% 100%, 0 100%)", // imperfect: cut top-right
//                     borderRadius: "18px",
//                   }}
//                 >
//                   <div className="text-[15px] font-bold" style={{ color: cardTitle }}>
//                     {c.topic}
//                   </div>
//                   <div className="text-[13px] mt-1 leading-5">{c.summary}</div>

//                   {/* lime notch accent */}
//                   <div
//                     style={{
//                       position: "absolute",
//                       top: 0,
//                       right: 0,
//                       width: 42,
//                       height: 42,
//                       background: lime,
//                       clipPath: "polygon(100% 0, 0 0, 100% 100%)",
//                       borderTopRightRadius: "18px",
//                     }}
//                   />
//                 </div>
//               </motion.div>
//             ))}
//         </AnimatePresence>

//         {/* subtle lime ring when open */}
//         <AnimatePresence>
//           {open && (
//             <motion.div
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1.15, opacity: 0.25 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ duration: 0.6 }}
//               className="absolute rounded-full"
//               style={{
//                 width: 260,
//                 height: 260,
//                 border: `6px dotted ${lime}`,
//               }}
//             />
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }

//------------------------------

// "use client";

// import { useState } from "react";
// import { ChevronDown, ChevronUp } from "lucide-react";

// export default function CheatCards({ data, theme }) {
//   const isNeon = theme === "neon";
//   const items = data?.cheatsheet ?? [];
//   const [open, setOpen] = useState(true);

//   const lime = "#18D860"; // greener lime

//   return (
//     <div>
//       <div className="flex items-center justify-between">
//         <h2 className={`text-2xl md:text-3xl font-black ${isNeon ? "text-white" : "text-[#111827]"}`}>
//           Cheat Cards
//         </h2>
//         <button
//           onClick={() => setOpen((v) => !v)}
//           className={`${isNeon ? "bg-white/10 text-white hover:bg-white/15" : "bg-gray-100 text-gray-900 hover:bg-gray-200"} px-3 py-2 rounded-xl text-sm flex items-center gap-2`}
//         >
//           {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
//           {open ? "Hide" : "Show"}
//         </button>
//       </div>

//       {open && (
//         <div className="mt-5">
//           <div className="overflow-x-auto no-scrollbar">
//             <div className="flex gap-6 pr-4 snap-x snap-mandatory">
//               {items.map((c, i) => {
//                 const lightBg = i % 2 === 0;
//                 const bg = lightBg ? "#ffffff" : "#E9FCD7"; // white / lime-tint
//                 const text = "#111827";
//                 const notch = lime;

//                 return (
//                   <div
//                     key={i}
//                     className="min-w-[360px] md:min-w-[420px] snap-start"
//                   >
//                     <div
//                       className="relative p-6 md:p-7"
//                       style={{
//                         background: bg,
//                         color: text,
//                         borderRadius: "28px",
//                         // “imperfect” top-right notch via clip
//                         clipPath: "polygon(0 0, 88% 0, 100% 14%, 100% 100%, 0 100%)",
//                       }}
//                     >
//                       {/* notch accent */}
//                       <div
//                         style={{
//                           position: "absolute",
//                           top: 0,
//                           right: 0,
//                           width: 56,
//                           height: 56,
//                           background: notch,
//                           clipPath: "polygon(100% 0, 0 0, 100% 100%)",
//                           borderTopRightRadius: "28px",
//                         }}
//                       />

//                       <div className="text-[18px] md:text-[20px] font-extrabold leading-tight">
//                         {c.topic}
//                       </div>
//                       <p className="text-[14px] md:text-[15px] leading-7 mt-3 opacity-80">
//                         {c.summary}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* subtle divider under the row */}
//           <div className="mt-6 h-[1px]" style={{ background: isNeon ? "rgba(255,255,255,.08)" : "#e5e7eb" }} />
//         </div>
//       )}
//     </div>
//   );
// }

//------------------------

"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function CheatCards({ data, theme }) {
  const isNeon = theme === "neon";
  const lime = "#D7FF64"; // bright modern green

  const items = data?.cheatsheet ?? [];
  const [open, setOpen] = useState(true);

  return (
    <section className="mt-10">
      <div className="flex items-center justify-between">
        <h2 className={`text-3xl font-black ${isNeon ? "text-white" : "text-black"}`}>
          Cheat Cards
        </h2>
        <button
          onClick={() => setOpen(!open)}
          className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2
          ${isNeon ? "bg-white/10 text-white hover:bg-white/15" : "bg-gray-200 hover:bg-gray-300"}`}
        >
          {open ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
          {open ? "Hide" : "Show"}
        </button>
      </div>

      {open && (
        <div className="mt-6 space-y-6 max-h-[75vh] overflow-y-auto pr-2">
          {items.map((c, i) => {
            const bg = i % 2 === 0 ? "#ffffff" : lime;

            return (
              <article
                key={i}
                className="p-8 relative transition-all duration-300 hover:scale-[1.015]"
                style={{
                  background: bg,
                  borderRadius: "32px",
                  clipPath: "polygon(0 0, 88% 0, 100% 14%, 100% 100%, 0 100%)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 70,
                    height: 70,
                    background: "#111",
                    clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                    borderTopRightRadius: "32px",
                  }}
                />

                <h3 className="text-[22px] font-extrabold leading-snug text-black">
                  {c.topic}
                </h3>
                <p className="text-[17px] leading-8 text-gray-700 mt-4">
                  {c.summary}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
