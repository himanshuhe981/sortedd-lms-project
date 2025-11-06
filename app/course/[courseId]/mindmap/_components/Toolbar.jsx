// "use client";

// import { motion } from "framer-motion";
// import { Search, Download, Gamepad2, Sun, Moon, Share2, GitBranch } from "lucide-react";

// export default function Toolbar({
//   query, setQuery,
//   theme, setTheme,
//   mode, setMode,
//   onDownloadPDF,
//   onStartGame,
// }) {
//   const isNeon = theme === "neon";

//   return (
//     <div className={`rounded-xl border ${isNeon ? "border-white/10 bg-white/5" : "bg-white"} shadow-sm p-3`}>
//       <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
//         {/* Search */}
//         <div className="flex items-center gap-2 w-full md:max-w-md">
//           <Search className={`${isNeon ? "text-white/70" : "text-gray-500"}`} size={18} />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search topics, subtopics, summaries…"
//             className={`w-full bg-transparent outline-none ${isNeon ? "text-white placeholder:text-white/50" : "text-gray-800"}`}
//           />
//         </div>

//         {/* Actions */}
//         <div className="flex items-center gap-2">
//           {/* Mode toggle */}
//           <button
//             onClick={() => setMode(mode === "tree" ? "radial" : "tree")}
//             className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-2 ${
//               isNeon ? "border-white/15 bg-white/5 hover:bg-white/10" : "bg-gray-100 hover:bg-gray-200"
//             }`}
//             title="Toggle radial/tree"
//           >
//             {mode === "tree" ? <GitBranch size={16} /> : <Share2 size={16} />}
//             {mode === "tree" ? "Radial" : "Tree"}
//           </button>

//           {/* Theme toggle */}
//           <button
//             onClick={() => setTheme(isNeon ? "light" : "neon")}
//             className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-2 ${
//               isNeon ? "border-white/15 bg-white/5 hover:bg-white/10" : "bg-gray-100 hover:bg-gray-200"
//             }`}
//           >
//             {isNeon ? <Sun size={16} /> : <Moon size={16} />}
//             {isNeon ? "Light" : "Neon"}
//           </button>

//           {/* Download */}
//           <button
//             onClick={onDownloadPDF}
//             className={`px-3 py-2 rounded-lg border text-sm flex items-center gap-2 ${
//               isNeon ? "border-white/15 bg-white/5 hover:bg-white/10" : "bg-gray-100 hover:bg-gray-200"
//             }`}
//           >
//             <Download size={16} /> PDF
//           </button>

//           {/* Game */}
//           <button
//             onClick={onStartGame}
//             className={`px-3 py-2 rounded-lg text-sm ${
//               isNeon ? "bg-fuchsia-600/80 hover:bg-fuchsia-600 text-white" : "bg-indigo-600 hover:bg-indigo-700 text-white"
//             }`}
//           >
//             <div className="flex items-center gap-2"><Gamepad2 size={16}/> Practice</div>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { Search, Download, Sun, Moon, Share2, GitBranch } from "lucide-react";

// export default function Toolbar({
//   query, setQuery,
//   theme, setTheme,
//   mode, setMode,
//   onDownloadPDF,
//   onStartGame,
// }) {
//   const isNeon = theme === "neon";

//   return (
//     <div className={`${isNeon ? "bg-white/5" : "bg-white"} rounded-2xl border ${isNeon ? "border-white/10" : "border-gray-200"} px-4 py-3`}>
//       <div className="flex flex-col md:flex-row items-center gap-3 justify-between">
//         <div className="flex items-center gap-3 md:flex-1 w-full">
//           <Search size={18} className={`${isNeon ? "text-white/70" : "text-gray-500"}`} />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search topics, subtopics, summaries…"
//             className={`w-full bg-transparent outline-none text-[15px] ${isNeon ? "placeholder:text-white/50" : ""}`}
//           />
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => setMode(mode === "radial" ? "tree" : "radial")}
//             className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 ${isNeon ? "bg-white/10 hover:bg-white/15" : "bg-gray-100 hover:bg-gray-200"}`}
//           >
//             {mode === "radial" ? <GitBranch size={16} /> : <Share2 size={16} />}
//             {mode === "radial" ? "Tree" : "Radial"}
//           </button>

//           <button
//             onClick={() => setTheme(isNeon ? "light" : "neon")}
//             className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 ${isNeon ? "bg-white/10 hover:bg-white/15" : "bg-gray-100 hover:bg-gray-200"}`}
//           >
//             {isNeon ? <Sun size={16} /> : <Moon size={16} />}
//             {isNeon ? "Light" : "Neon"}
//           </button>

//           <button
//             onClick={onDownloadPDF}
//             className={`px-3 py-2 rounded-xl text-sm flex items-center gap-2 ${isNeon ? "bg-white/10 hover:bg-white/15" : "bg-gray-100 hover:bg-gray-200"}`}
//           >
//             <Download size={16} /> PDF
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

//-----------------------------

// "use client";

// import { Search, Download, Sun, Moon, Share2, GitBranch, Maximize2, Minimize2 } from "lucide-react";
// import { useEffect, useState } from "react";

// export default function Toolbar({
//   query, setQuery,
//   theme, setTheme,
//   mode, setMode,
//   onDownloadPDF,
//   onToggleFull,
// }) {
//   const isNeon = theme === "neon";
//   const [isFull, setIsFull] = useState(false);

//   useEffect(() => {
//     const handler = () => setIsFull(!!document.fullscreenElement);
//     document.addEventListener("fullscreenchange", handler);
//     return () => document.removeEventListener("fullscreenchange", handler);
//   }, []);

//   const btn = `${isNeon ? "bg-white/10 hover:bg-white/15 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900"} px-3 py-2 rounded-xl text-sm flex items-center gap-2`;

//   return (
//     <div className={`${isNeon ? "bg-white/5" : "bg-white"} rounded-2xl border ${isNeon ? "border-white/10" : "border-gray-200"} px-4 py-3`}>
//       <div className="flex flex-col md:flex-row items-center gap-3 justify-between">
//         <div className="flex items-center gap-3 md:flex-1 w-full">
//           <Search size={18} className={`${isNeon ? "text-white/70" : "text-gray-500"}`} />
//           <input
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search topics, subtopics, summaries…"
//             className={`w-full bg-transparent outline-none text-[15px] ${isNeon ? "placeholder:text-white/50" : ""}`}
//           />
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => setMode(mode === "radial" ? "tree" : "radial")}
//             className={btn}
//           >
//             {mode === "radial" ? <GitBranch size={16} /> : <Share2 size={16} />}
//             {mode === "radial" ? "Tree" : "Radial"}
//           </button>

//           <button
//             onClick={() => setTheme(isNeon ? "light" : "neon")}
//             className={btn}
//           >
//             {isNeon ? <Sun size={16} /> : <Moon size={16} />}
//             {isNeon ? "Light" : "Neon"}
//           </button>

//           <button onClick={onDownloadPDF} className={btn}>
//             <Download size={16} /> PDF
//           </button>

//           <button onClick={onToggleFull} className={btn}>
//             {isFull ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
//             {isFull ? "Exit" : "Full"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


//---------------------------------------------

"use client";

import { Search, Download, Sun, Moon, Share2, GitBranch, Maximize2, Minimize2 } from "lucide-react";

export default function Toolbar({
  query, setQuery,
  theme, setTheme,
  mode, setMode,
  onDownloadPDF,
  onToggleFull,
  isFull,
}) {
  const isNeon = theme === "neon";
  const btn = `${isNeon ? "bg-white/10 hover:bg-white/15 text-white" : "bg-gray-100 hover:bg-gray-200 text-gray-900"} px-3 py-2 rounded-xl text-sm flex items-center gap-2`;

  return (
    <div className={`${isNeon ? "bg-white/5" : "bg-white"} rounded-2xl border ${isNeon ? "border-white/10" : "border-gray-200"} px-4 py-3`}>
      <div className="flex flex-col md:flex-row items-center gap-3 justify-between">
        <div className="flex items-center gap-3 md:flex-1 w-full">
          <Search size={18} className={`${isNeon ? "text-white/70" : "text-gray-500"}`} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, subtopics, summaries…"
            className={`w-full bg-transparent outline-none text-[15px] ${isNeon ? "placeholder:text-white/50" : ""}`}
          />
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setMode(mode === "radial" ? "tree" : "radial")} className={btn}>
            {mode === "radial" ? <GitBranch size={16} /> : <Share2 size={16} />}
            {mode === "radial" ? "Tree" : "Radial"}
          </button>

          <button onClick={() => setTheme(isNeon ? "light" : "neon")} className={btn}>
            {isNeon ? <Sun size={16} /> : <Moon size={16} />}
            {isNeon ? "Light" : "Neon"}
          </button>

          <button onClick={onDownloadPDF} className={btn}>
            <Download size={16} /> PDF
          </button>

          <button onClick={onToggleFull} className={btn}>
            {isFull ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            {isFull ? "Exit" : "Full"}
          </button>
        </div>
      </div>
    </div>
  );
}
