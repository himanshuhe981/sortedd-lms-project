// import React from 'react'

// function ChaptersList({course}) {

//     const CHAPTERS=course?.courseLayout?.chapters

//   return (
//     <div className='mt-4'>
//         <h2 className='font-medium text-xl'>Chapters</h2>
//         <div className='mt-4'>
//             {
//                 CHAPTERS?.map((chapter,index)=>(
//                     <div key={index} className='flex items-center  p-4 rounded-lg shadow-md border mb-2 cursor-pointer' >
//                         <h2 className={index==1?'text-8xl text-blue-200 mr-10 ml-4':'text-8xl text-blue-200 mr-4 ml-4'}>{index}</h2>
//                         <h2 className='text-8xl text-blue-200 mr-4 ml-4'>|</h2>
//                         <div className='p-2'>
//                             <h2 className='font-medium text-lg'>{chapter?.title}</h2>
//                             <p className='font-light p-2 text-sm text-gray-800'>{chapter.summary}</p>   
//                         </div>                    
//                     </div>
//                 ))
//             }
//         </div>
//     </div>
//   )
// }

// export default ChaptersList

//-----------------------

// import React from 'react';
// import FlowingMenu from '@/components/FlowingMenu';
// function ChaptersList({ course }) {

//   // 2. Get the chapters, providing a default empty array
//   const CHAPTERS = course?.courseLayout?.chapters || [];

//   // 3. Transform CHAPTERS data into the format FlowingMenu expects
//   const flowingMenuItems = CHAPTERS.map((chapter, index) => {
//     return {
//       link: '#', // You can change this to a real link, e.g., `/chapter/${chapter.id}`
//       text: chapter.title,
//       // FlowingMenu requires an image. We'll use a placeholder.
//       image: `https://picsum.photos/600/400?random=${index + 1}` 
//     };
//   });

//   return (
//     <div className='mt-4'>
//       <h2 className='font-medium text-xl'>Chapters</h2>
      
//       {/* 4. Use the FlowingMenu component */}
//       <div className='mt-4 shadow-md rounded-lg' style={{ height: '600px', position: 'relative' }}>
//         {CHAPTERS.length > 0 ? (
//           <FlowingMenu items={flowingMenuItems} />
//         ) : (
//           <p className="text-center p-10">No chapters found for this course.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ChaptersList;

// import React from 'react';
// import FlowingMenu from '@/components/FlowingMenu';

// function ChaptersList({ course }) {

//   const CHAPTERS = course?.courseLayout?.chapters || [];

//   // 1. Transformed data now passes 'summary' instead of 'image'
//   const flowingMenuItems = CHAPTERS.map((chapter) => {
//     return {
//       link: '#', // You can change this
//       text: chapter.title,
//       summary: chapter.summary // <-- This is the new part
//     };
//   });

//   return (
//     <div className='mt-4'>
//       <h2 className='font-medium text-xl'>Chapters</h2>
      
//       {/* 2. This part remains the same */}
//       <div className='mt-4 shadow-md rounded-lg' style={{ height: '600px', position: 'relative' }}>
//         {CHAPTERS.length > 0 ? (
//           <FlowingMenu items={flowingMenuItems} />
//         ) : (
//           <p className="text-center p-10">No chapters found for this course.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ChaptersList;

//-----------------------

// import React from 'react';
// import FlowingMenu from '@/components/FlowingMenu'; // Make sure this path is correct

// function ChaptersList({ course }) {

//   const CHAPTERS = course?.courseLayout?.chapters || [];

//   const flowingMenuItems = CHAPTERS.map((chapter) => {
    
//     // --- CHANGE HERE ---
//     // This regex removes any leading symbols/emojis
//     // It looks for one or more characters at the start (^) that are NOT
//     // a word character (\w) or whitespace (\s), and replaces them with nothing.
//     const cleanedTitle = chapter.title.replace(/^[^\w\s]+/, '').trim();

//     return {
//       link: '#', // You can change this
//       text: cleanedTitle, // Use the cleaned title
//       summary: chapter.summary 
//     };
//   });

//   return (
//     <div className='mt-4'>
//       <h2 className='font-semibold text-2xl my-2'>Chapters</h2>
      
//       <div className='mt-4 shadow-md rounded-lg' style={{ height: '600px', position: 'relative' }}>
//         {CHAPTERS.length > 0 ? (
//           <FlowingMenu items={flowingMenuItems} />
//         ) : (
//           <p className="text-center p-10">No chapters found for this course.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ChaptersList;

//--responsive version-------------------

import React from 'react';
import FlowingMenu from '@/components/FlowingMenu';

function ChaptersList({ course }) {
  const CHAPTERS = course?.courseLayout?.chapters || [];

  const flowingMenuItems = CHAPTERS.map((chapter) => {
    const cleanedTitle = chapter.title.replace(/^[^\w\s]+/, '').trim();
    
    return {
      link: '#',
      text: cleanedTitle,
      summary: chapter.summary 
    };
  });

  return (
    <div className='mt-6 lg:mt-8 mx-4 sm:mx-6 lg:mx-8 xl:mx-12'>
      <h2 className='font-semibold text-xl sm:text-2xl lg:text-3xl my-3 sm:my-4'>Chapters</h2>
      
      <div className='mt-4 rounded-lg overflow-hidden border border-[#BCE94C] shadow-lg'
           style={{ 
             height: '60vh',
             minHeight: '400px',
             maxHeight: '600px',
             position: 'relative'
           }}>
        {CHAPTERS.length > 0 ? (
          <FlowingMenu items={flowingMenuItems} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-center p-10 text-gray-500 text-lg">No chapters found for this course.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChaptersList;