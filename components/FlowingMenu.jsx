

// import React from 'react';
// import { gsap } from 'gsap';

// function FlowingMenu({ items = [] }) {
//   return (
//     <div className="w-full h-full overflow-hidden">
//       <nav className="flex flex-col h-full m-0 p-0">
//         {items.map((item, idx) => (
//           <MenuItem key={idx} {...item} />
//         ))}
//       </nav>
//     </div>
//   );
// }

// // 1. Props changed: 'image' is now 'summary'
// function MenuItem({ link, text, summary }) {
//   const itemRef = React.useRef(null);
//   const marqueeRef = React.useRef(null);
//   const marqueeInnerRef = React.useRef(null);

//   const animationDefaults = { duration: 0.6, ease: 'expo' };

//   const findClosestEdge = (mouseX, mouseY, width, height) => {
//     const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
//     const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
//     return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
//   };

//   const handleMouseEnter = ev => {
//     if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
//     const rect = itemRef.current.getBoundingClientRect();
//     const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

//     gsap
//       .timeline({ defaults: animationDefaults })
//       .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
//       .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' })
//       .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' });
//   };

//   const handleMouseLeave = ev => {
//     if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
//     const rect = itemRef.current.getBoundingClientRect();
//     const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

//     gsap
//       .timeline({ defaults: animationDefaults })
//       .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
//       .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' });
//   };

//   // 2. Marquee content updated to show summary
//   const repeatedMarqueeContent = Array.from({ length: 4 }).map((_, idx) => (
//     <React.Fragment key={idx}>
//       {/* 3. Marquee text color changed to black */}
//       <span className="text-black uppercase font-normal text-[4vh] leading-[1.2] p-[1vh_1vw_0]">{text}</span>
      
//       {/* 4. Replaced image with summary */}
//       <p className="font-light text-base text-black p-2 mx-4 max-w-xs text-left">
//         {summary}
//       </p>

//     </React.Fragment>
//   ));

//   return (
//     // 5. Separator shadow color changed to your theme color
//     <div className="flex-1 relative overflow-hidden text-center shadow-[0_-1px_0_0_#BCE94C]" ref={itemRef}>
//       <a
//         className={
//           "flex items-center justify-center h-full relative cursor-pointer uppercase no-underline font-semibold text-[4vh] " +
//           // 6. Default text is now 'text-black'
//           "text-black " +
//           // 7. Hover/focus text is now 'text-black'
//           "hover:text-black focus:text-black focus-visible:text-black"
//         }
//         href={link}
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//       >
//         {text}
//       </a>
//       <div
//         // 8. Marquee background is now '#BCE94C'
//         className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-[#BCE94C] translate-y-[101%]"
//         ref={marqueeRef}
//       >
//         <div className="h-full w-[200%] flex" ref={marqueeInnerRef}>
//           <div className="flex items-center relative h-full w-[200%] will-change-transform animate-marquee">
//             {repeatedMarqueeContent}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FlowingMenu;

//-----------------
// import React from 'react';
// import { gsap } from 'gsap';

// function FlowingMenu({ items = [] }) {
//   return (
//     <div className="w-full h-full overflow-hidden">
//       <nav className="flex flex-col h-full m-0 p-0">
//         {items.map((item, idx) => (
//           <MenuItem key={idx} {...item} />
//         ))}
//       </nav>
//     </div>
//   );
// }

// function MenuItem({ link, text, summary }) {
//   const itemRef = React.useRef(null);
//   const marqueeRef = React.useRef(null);
//   const marqueeInnerRef = React.useRef(null);

//   const animationDefaults = { duration: 0.6, ease: 'expo' };

//   const findClosestEdge = (mouseX, mouseY, width, height) => {
//     const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
//     const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
//     return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
//   };

//   const handleMouseEnter = ev => {
//     if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
//     const rect = itemRef.current.getBoundingClientRect();
//     const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

//     gsap
//       .timeline({ defaults: animationDefaults })
//       .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
//       .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' })
//       .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' });
//   };

//   const handleMouseLeave = ev => {
//     if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
//     const rect = itemRef.current.getBoundingClientRect();
//     const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

//     gsap
//       .timeline({ defaults: animationDefaults })
//       .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
//       .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' });
//   };

//   // This creates the content for the looping marquee
//   // We need 2 copies to fill the w-[200%] parent for a smooth loop
//   const repeatedMarqueeContent = Array.from({ length: 2 }).map((_, idx) => (
    
//     // Each item is 100% of the viewport width (w-1/2 of the 200% parent)
//     // We use 'flex' to create the column layout inside.
//     <div key={idx} className="flex w-1/2 flex-shrink-0 items-center p-8">
      
//       {/* "SUMMARY" title column (takes 1/4 of the width) */}
//       <div className="w-1/4 flex-shrink-0 pr-4 text-right">
//         <span className="text-black uppercase font-semibold text-2xl leading-[1.2]">
//           SUMMARY
//         </span>
//       </div>
      
//       {/* Summary text column (takes 3/4 of the width) */}
//       <div className="w-3/4 flex-shrink-0 pl-4">
//         {/* We use 'line-clamp-2' to force it to 2 lines */}
//         <p className="font-normal text-lg text-black text-left line-clamp-2">
//           {summary}
//         </p>
//       </div>

//     </div>
//   ));

//   return (
//     // This is the main container for one list item
//     <div className="flex-1 relative overflow-hidden text-center shadow-[0_-1px_0_0_#BCE94C]" ref={itemRef}>
      
//       {/* This is the visible, non-hovered text. It's a <div> so it's not clickable. */}
//       <div
//         className={
//           "flex items-center justify-center h-full relative cursor-pointer uppercase no-underline font-semibold text-[4vh] " +
//           "text-black " + // Default text color
//           "hover:text-black focus:text-black focus-visible:text-black" // Hover/focus text color
//         }
//         onMouseEnter={handleMouseEnter}
//         onMouseLeave={handleMouseLeave}
//       >
//         {text}
//       </div>
      
//       {/* This is the hover-state marquee panel */}
//       <div
//         className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-[#BCE94C] translate-y-[101%]" // Hover bg color
//         ref={marqueeRef}
//       >
//         <div className="h-full w-[200%] flex" ref={marqueeInnerRef}>
//           <div className="flex items-center relative h-full w-[200%] will-change-transform animate-marquee">
//             {repeatedMarqueeContent}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default FlowingMenu;

//----------responsive version--------------

import React from 'react';
import { gsap } from 'gsap';

function FlowingMenu({ items = [] }) {
  return (
    <div className="w-full h-full overflow-hidden">
      <nav className="flex flex-col h-full m-0 p-0">
        {items.map((item, idx) => (
          <MenuItem key={idx} {...item} />
        ))}
      </nav>
    </div>
  );
}

function MenuItem({ link, text, summary }) {
  const itemRef = React.useRef(null);
  const marqueeRef = React.useRef(null);
  const marqueeInnerRef = React.useRef(null);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const findClosestEdge = (mouseX, mouseY, width, height) => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
  };

  const handleMouseEnter = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' })
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' });
  };

  const handleMouseLeave = ev => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(ev.clientX - rect.left, ev.clientY - rect.top, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' });
  };

  // Handle touch events for mobile
  const handleTouchStart = (ev) => {
    handleMouseEnter(ev.touches[0]);
  };

  const handleTouchEnd = (ev) => {
    if (ev.touches.length === 0) {
      handleMouseLeave(ev);
    }
  };

  // Responsive marquee content
  const repeatedMarqueeContent = Array.from({ length: 2 }).map((_, idx) => (
    <div key={idx} className="flex w-1/2 flex-shrink-0 items-center p-4 sm:p-6 lg:p-8">
      
      {/* "SUMMARY" title column - hidden on mobile, visible on tablet+ */}
      <div className="hidden sm:block w-1/4 flex-shrink-0 pr-3 sm:pr-4 text-right">
        <span className="text-black uppercase font-semibold text-sm sm:text-base lg:text-lg xl:text-xl leading-[1.2]">
          SUMMARY
        </span>
      </div>
      
      {/* Summary text column - full width on mobile, 3/4 on larger screens */}
      <div className="w-full sm:w-3/4 flex-shrink-0 sm:pl-4">
        <p className="font-normal text-xs sm:text-sm lg:text-base xl:text-lg text-black text-left line-clamp-2 sm:line-clamp-3 leading-tight sm:leading-snug">
          {summary || "No description available"}
        </p>
      </div>
    </div>
  ));

  return (
    <div 
      className="flex-1 relative overflow-hidden text-center shadow-[0_-1px_0_0_#BCE94C] border-b border-[#BCE94C] last:border-b-0"
      ref={itemRef}
    >
      
      {/* Main clickable area */}
      <div
        className={
          "flex items-center justify-center h-full relative cursor-pointer uppercase no-underline font-semibold " +
          "text-black hover:text-black focus:text-black focus-visible:text-black " +
          "text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2.5vh] " + // Responsive text sizes
          "px-2 py-4 sm:py-6" // Responsive padding
        }
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <span className="line-clamp-1 px-2 text-center">
          {text}
        </span>
      </div>
      
      {/* Hover-state marquee panel */}
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-[#BCE94C] translate-y-[101%]"
        ref={marqueeRef}
      >
        <div className="h-full w-[200%] flex" ref={marqueeInnerRef}>
          <div className="flex items-center relative h-full w-[200%] will-change-transform animate-marquee">
            {repeatedMarqueeContent}
          </div>
        </div>
      </div>
    </div>
  );
}

// Add custom animation for marquee
const style = `
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 20s linear infinite;
}
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = style;
  document.head.appendChild(styleSheet);
}

export default FlowingMenu;