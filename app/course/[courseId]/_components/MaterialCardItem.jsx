//--------my version(tutor) small mistake (--uppercase and lower case mismatch )--------otherwise working

// import React, { useState } from 'react'
// import Image from 'next/image'
// import { Button } from '@/components/ui/button'
// import { RefreshCcw } from 'lucide-react';
// import axios from 'axios';

// function MaterialCardItem({item,studyTypeContent,course,refreshData}) {

//     const [loading,setLoading]=useState(false);


//     const GenerateContent=async()=>{
//       setLoading(true);
//       // console.log(course);

//       let chapters='';
//       course?.courseLayout.chapters.forEach(chapter=>{
//         chapters=(chapter.title||chapter.chapterTitle)+','+chapters
//       })
      
//       // console.log(chapters);
      

//       const result=await axios.post('/api/study-type-content',{
//        courseId:course?.courseId,
//        type:item.name,
//        chapters:chapters
//       })

//       setLoading(false);
//       console.log(result);
//       refreshData(true);
//       console.log("studyTypeContent is:", studyTypeContent);

      
//     }

//   return (
//     // <div className={`border shadow-md rounded-lg p-4 flex flex-col items-center mt-4  
//     // ${studyTypeContent?.[item.type]?.length==null&&'grayscale'}`}>
//     //     {studyTypeContent?.[item.type]?.length==null?<h2 className='p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2 '>Generate</h2>
//     //     :<h2 className='p-1 px-2 bg-green-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2 '>Ready</h2>}
//     //      <Image src={item.icon} alt={item.name} width={50} height={50} ></Image>
//     //       <h2 className='font-mono mt-2'>{item.name}</h2>
//     //       <p className='text-gray-400 text-sm text-center mt-1'>{item.desc}</p>

//     //       {studyTypeContent?.[item.type]?.length==null?<Button  variant='outline' className={'mt-3 w-full'} onClick={()=>GenerateContent()} >
//     //       {loading&&<RefreshCcw className='animate-spin'></RefreshCcw>}Generate</Button> 
//     //       :<Button  variant='outline' className={'mt-3 w-full'}>View</Button>}
//     // </div>

    

//   )
// }

// export default MaterialCardItem

// // ------------------------------ version (2) works but has flawed logic to display generate generate geenrating and view buttons--------------------------------------

// import React, { useState } from 'react';
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { RefreshCcw } from 'lucide-react';
// import axios from 'axios';
// import { toast } from 'sonner';
// import Link from 'next/link';

// function MaterialCardItem({ item, studyTypeContent, course, refreshData }) {
//   const [loading, setLoading] = useState(false);

//   // Find correct key case-insensitively (e.g. flashCard vs flashcard)
//   const key = Object.keys(studyTypeContent || {}).find(
//     (k) => k.toLowerCase() === item.type.toLowerCase()
//   );
//   const content = key ? studyTypeContent[key] : null;

//   const GenerateContent = async () => {
//     toast('Genrating your content')
//     setLoading(true);

//     let chapters = '';
//     course?.courseLayout?.chapters?.forEach((chapter) => {
//       chapters = (chapter.title || chapter.chapterTitle) + ',' + chapters;
//     });

//     try {
//       const result = await axios.post('/api/study-type-content', {
//         courseId: course?.courseId,
//         type: item.name,//****lafda hai thoda */
//         chapters: chapters,
//       });

//       console.log(result);
//       refreshData(true);
//       toast('Your content is ready to view ')
//     } catch (error) {
//       console.error('Error generating study content:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
    
//     <div
//       className={`border shadow-md rounded-lg p-4 flex flex-col items-center mt-4 
//       ${!content ? 'grayscale' : ''}`}
//     >
//       {/* Status Badge */}
//       {!content ? (
//         <h2 className="p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2">
//           Generate
//         </h2>
//       ) : (
//         <h2 className="p-1 px-2 bg-green-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2">
//           Ready
//         </h2>
//       )}

//       <Image src={item.icon} alt={item.name} width={50} height={50} />
//       <h2 className="font-mono mt-2">{item.name}</h2>
//       <p className="text-gray-400 text-sm text-center mt-1">{item.desc}</p>

//       {/* Action Button */}
//       {!content ? (
//         <Button
//           variant="outline"
//           className="mt-3 w-full"
//           onClick={() => GenerateContent()}
//           disabled={loading}
//         >
//           {loading && <RefreshCcw className="animate-spin mr-2" />}
//           Generate
//         </Button>
//       ) : (
//         <Link href={'/course/'+course?.courseId+item.path}><Button variant="outline" className="mt-3 w-full">
//           View
//         </Button></Link>
//       )}
//     </div>
    
//   );
// }

// export default MaterialCardItem;

//-------------------------------------------------------------

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { RefreshCcw } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Link from 'next/link';
import { CometCard } from '@/components/ui/comet-card';
import { Spinner } from '@/components/ui/shadcn-io/spinner';


function MaterialCardItem({ item, studyTypeContent, course, refreshData }) {
  const [loading, setLoading] = useState(false);

  // Gate toasts so they only fire if the user clicked "Generate" in this session
  const userInitiatedRef = useRef(false);
  const pollIdRef = useRef(null);

  // --- Helpers ---
  const hasData = (val) => {
    if (val == null) return false;
    if (typeof val === 'string') {
      const s = val.trim();
      if (!s) return false;
      try { return hasData(JSON.parse(s)); } catch { return true; }
    }
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'object') return Object.keys(val).length > 0;
    return !!val;
  };

  const hasContent = (() => {
    if (!studyTypeContent) return false;
    switch (item.type.toLowerCase()) {
      case 'notes':    return hasData(studyTypeContent.notes);
      case 'flashcard':return hasData(studyTypeContent.flashCard?.content);
      case 'quiz':     return hasData(studyTypeContent.quiz?.content);
      case 'mindmap':  return hasData(studyTypeContent.mindmap?.content);
      default:         return false;
    }
  })();

  // Start/stop polling only when user initiated generation
  useEffect(() => {
    // If user clicked Generate and content isn't ready, start polling
    if (userInitiatedRef.current && loading && !hasContent && !pollIdRef.current) {
      pollIdRef.current = setInterval(() => {
        // Re-fetch the latest studyTypeContent from backend
        refreshData(true);
      }, 2000);
    }

    // If content became ready and this was user-initiated, stop spinner & toast ONCE
    if (userInitiatedRef.current && hasContent) {
      setLoading(false);
      userInitiatedRef.current = false; // prevent future toasts on refresh
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
      toast('Your content is ready!');
    }

    // Cleanup on unmount or re-render
    return () => {
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
    };
    // We intentionally depend only on these; `refreshData` is stable in Next/React apps.
  }, [loading, hasContent, refreshData]);

  const GenerateContent = async () => {
    // Mark that this generation was user-initiated (so only this run can toast)
    userInitiatedRef.current = true;
    setLoading(true);
    toast('Generating your content...');

    // Build chapter list
    let chapters = '';
    course?.courseLayout?.chapters?.forEach((chapter) => {
      chapters = (chapter.title || chapter.chapterTitle) + ',' + chapters;
    });

    try {
      await axios.post('/api/study-type-content', {
        courseId: course?.courseId,
        type: item.name, // keeping your existing type
        chapters,
      });
      // Do NOT stop loading here; we keep spinner until polling finds content
      // First poll will start via the useEffect when loading && !hasContent
    } catch (error) {
      console.error('Error generating study content:', error);
      toast.error('Failed to generate. Try again.');
      userInitiatedRef.current = false;
      setLoading(false);
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
    }
  };

  return (
    <CometCard rotateDepth={5} translateDepth={8} className={''}>
    <div
      className={`border-1 border-black rounded-4xl p-4 flex flex-col items-center mt-4 hover:border-[#BCE94C] hover:border-3 ${
        !hasContent ? 'grayscale' : ''
      }`}
    >
      <div className='w-full flex justify-end pr-4 pt-4 border-'>
        {/* Status Badge */}
      {!hasContent ? (
        <h2 className="p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2">
          {loading ? 'Generating...' : 'Generate'}
        </h2>
      ) : (
        <h2 className="p-1 px-2 bg-[#BCE94C] rounded-full text-[10px] text-black mb-2 border border-black">
          Ready
        </h2>
      )}
      </div>

      <Image src={item.icon} alt={item.name} width={96} height={96} />
      <h2 className="font-mono font-medium text-2xl mt-2">{item.name}</h2>
      <p className="text-[#586735] text-m text-center mt-4 mb-4">{item.desc}</p>

      {/* Action Button */}
      {!hasContent ? (
        <Button
          variant="outline"
          className="mt-3 w-full"
          onClick={GenerateContent}
          disabled={loading}
        >
          {loading ? (
            <>
              <Spinner className='h-6 w-6'/> Generating...
            </>
          ) : (
            'Generate'
          )}
        </Button>
      ) : (
        <Link href={`/course/${course?.courseId}${item.path}`}>
          <Button variant="outline" className="mt-3 w-full">
            View
          </Button>
        </Link>
      )}
    </div></CometCard>
  );
}


export default MaterialCardItem;
