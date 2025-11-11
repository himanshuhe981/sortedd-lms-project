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

// import React, { useState, useEffect, useRef } from 'react';
// import Image from 'next/image';
// import { Button } from '@/components/ui/button';
// import { RefreshCcw } from 'lucide-react';
// import axios from 'axios';
// import { toast } from 'sonner';
// import Link from 'next/link';
// import { CometCard } from '@/components/ui/comet-card';
// import { Spinner } from '@/components/ui/shadcn-io/spinner';


// function MaterialCardItem({ item, studyTypeContent, course, refreshData }) {
//   const [loading, setLoading] = useState(false);

//   // Gate toasts so they only fire if the user clicked "Generate" in this session
//   const userInitiatedRef = useRef(false);
//   const pollIdRef = useRef(null);

//   // --- Helpers ---
//   const hasData = (val) => {
//     if (val == null) return false;
//     if (typeof val === 'string') {
//       const s = val.trim();
//       if (!s) return false;
//       try { return hasData(JSON.parse(s)); } catch { return true; }
//     }
//     if (Array.isArray(val)) return val.length > 0;
//     if (typeof val === 'object') return Object.keys(val).length > 0;
//     return !!val;
//   };

//   const hasContent = (() => {
//     if (!studyTypeContent) return false;
//     switch (item.type.toLowerCase()) {
//       case 'notes':    return hasData(studyTypeContent.notes);
//       case 'flashcard':return hasData(studyTypeContent.flashCard?.content);
//       case 'quiz':     return hasData(studyTypeContent.quiz?.content);
//       case 'mindmap':  return hasData(studyTypeContent.mindmap?.content);
//       default:         return false;
//     }
//   })();

//   // Start/stop polling only when user initiated generation
//   useEffect(() => {
//     // If user clicked Generate and content isn't ready, start polling
//     if (userInitiatedRef.current && loading && !hasContent && !pollIdRef.current) {
//       pollIdRef.current = setInterval(() => {
//         // Re-fetch the latest studyTypeContent from backend
//         refreshData(true);
//       }, 2000);
//     }

//     // If content became ready and this was user-initiated, stop spinner & toast ONCE
//     if (userInitiatedRef.current && hasContent) {
//       setLoading(false);
//       userInitiatedRef.current = false; // prevent future toasts on refresh
//       if (pollIdRef.current) {
//         clearInterval(pollIdRef.current);
//         pollIdRef.current = null;
//       }
//       toast('Your content is ready!');
//     }

//     // Cleanup on unmount or re-render
//     return () => {
//       if (pollIdRef.current) {
//         clearInterval(pollIdRef.current);
//         pollIdRef.current = null;
//       }
//     };
//     // We intentionally depend only on these; `refreshData` is stable in Next/React apps.
//   }, [loading, hasContent, refreshData]);

//   const GenerateContent = async () => {
//     // Mark that this generation was user-initiated (so only this run can toast)
//     userInitiatedRef.current = true;
//     setLoading(true);
//     toast('Generating your content...');

//     // Build chapter list
//     let chapters = '';
//     course?.courseLayout?.chapters?.forEach((chapter) => {
//       chapters = (chapter.title || chapter.chapterTitle) + ',' + chapters;
//     });

//     try {
//       await axios.post('/api/study-type-content', {
//         courseId: course?.courseId,
//         type: item.name, // keeping your existing type
//         chapters,
//       });
//       // Do NOT stop loading here; we keep spinner until polling finds content
//       // First poll will start via the useEffect when loading && !hasContent
//     } catch (error) {
//       console.error('Error generating study content:', error);
//       toast.error('Failed to generate. Try again.');
//       userInitiatedRef.current = false;
//       setLoading(false);
//       if (pollIdRef.current) {
//         clearInterval(pollIdRef.current);
//         pollIdRef.current = null;
//       }
//     }
//   };

//   return (
//     <CometCard rotateDepth={5} translateDepth={8} className={''}>
//     <div
//       className={`border-1 border-black rounded-4xl p-4 flex flex-col items-center mt-4 hover:border-[#BCE94C] hover:border-3 ${
//         !hasContent ? 'grayscale' : ''
//       }`}
//     >
//       <div className='w-full flex justify-end pr-4 pt-4 border-'>
//         {/* Status Badge */}
//       {!hasContent ? (
//         <h2 className="p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2">
//           {loading ? 'Generating...' : 'Generate'}
//         </h2>
//       ) : (
//         <h2 className="p-1 px-2 bg-[#BCE94C] rounded-full text-[10px] text-black mb-2 border border-black">
//           Ready
//         </h2>
//       )}
//       </div>

//       <Image src={item.icon} alt={item.name} width={96} height={96} />
//       <h2 className="font-mono font-medium text-2xl mt-2">{item.name}</h2>
//       <p className="text-[#586735] text-m text-center mt-4 mb-4">{item.desc}</p>

//       {/* Action Button */}
//       {!hasContent ? (
//         <Button
//           variant="outline"
//           className="mt-3 w-full"
//           onClick={GenerateContent}
//           disabled={loading}
//         >
//           {loading ? (
//             <>
//               <Spinner className='h-6 w-6'/> Generating...
//             </>
//           ) : (
//             'Generate'
//           )}
//         </Button>
//       ) : (
//         <Link href={`/course/${course?.courseId}${item.path}`}>
//           <Button variant="outline" className="mt-3 w-full">
//             View
//           </Button>
//         </Link>
//       )}
//     </div></CometCard>
//   );
// }


// export default MaterialCardItem;

//------------

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { RefreshCcw, Play, Rocket, Sparkles, Eye } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Link from 'next/link';
import { CometCard } from '@/components/ui/comet-card';
import { Spinner } from '@/components/ui/shadcn-io/spinner';
import { motion } from 'framer-motion';

function MaterialCardItem({ item, studyTypeContent, course, refreshData }) {
  const [loading, setLoading] = useState(false);
  const userInitiatedRef = useRef(false);
  const pollIdRef = useRef(null);

  // Helper functions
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

  // Polling logic
  useEffect(() => {
    if (userInitiatedRef.current && loading && !hasContent && !pollIdRef.current) {
      pollIdRef.current = setInterval(() => {
        refreshData(true);
      }, 2000);
    }

    if (userInitiatedRef.current && hasContent) {
      setLoading(false);
      userInitiatedRef.current = false;
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
      toast.success('Your content is ready! 🎉');
    }

    return () => {
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
    };
  }, [loading, hasContent, refreshData]);

  const GenerateContent = async () => {
    userInitiatedRef.current = true;
    setLoading(true);
    toast.info('Generating your content...');

    let chapters = '';
    course?.courseLayout?.chapters?.forEach((chapter) => {
      chapters = (chapter.title || chapter.chapterTitle) + ',' + chapters;
    });

    try {
      await axios.post('/api/study-type-content', {
        courseId: course?.courseId,
        type: item.name,
        chapters,
      });
    } catch (error) {
      console.error('Error generating study content:', error);
      toast.error('Failed to generate. Please try again.');
      userInitiatedRef.current = false;
      setLoading(false);
      if (pollIdRef.current) {
        clearInterval(pollIdRef.current);
        pollIdRef.current = null;
      }
    }
  };

  // Icon mapping for different study types
  const getTypeIcon = (type) => {
    const icons = {
      'Notes': '📝',
      'Flashcard': '🎴', 
      'Quiz': '❓',
      'Mindmap': '🗺️'
    };
    return icons[type] || '📚';
  };

  return (
    <CometCard rotateDepth={3} translateDepth={4} className="w-full h-full">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className={`relative bg-white rounded-2xl p-6 border-2 transition-all duration-300 group h-full flex flex-col ${
          hasContent 
            ? 'border-gray-200 hover:border-[#BCE94C] hover:shadow-lg' 
            : 'border-gray-100 hover:border-gray-300'
        }`}
      >
        {/* Header with Status */}
        <div className="flex justify-between items-start mb-4">
          {/* Type Icon */}
          <div className={`p-3 rounded-xl ${
            hasContent ? 'bg-[#BCE94C]' : 'bg-gray-200'
          } transition-colors duration-300`}>
            <span className="text-2xl">{getTypeIcon(item.name)}</span>
          </div>

          {/* Status Badge */}
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${
            hasContent 
              ? 'bg-[#BCE94C] text-black border-[#BCE94C]' 
              : loading 
                ? 'bg-yellow-100 text-yellow-800 border-yellow-200' 
                : 'bg-gray-100 text-gray-600 border-gray-200'
          }`}>
            {hasContent ? 'Ready' : loading ? 'Generating...' : 'Not Generated'}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="font-bold text-xl text-gray-900 mb-2 group-hover:text-gray-800 transition-colors">
            {item.name}
          </h3>
          
          <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
            {item.desc}
          </p>

          {/* Action Button */}
          <div className="mt-auto">
            {!hasContent ? (
              <Button
                onClick={GenerateContent}
                disabled={loading}
                className="w-full bg-black hover:bg-[#BCE94C] hover:text-black text-white transition-all duration-300 py-3 group/btn"
              >
                {loading ? (
                  <>
                    <Spinner className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Rocket className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                    Generate Content
                  </>
                )}
              </Button>
            ) : (
              <Link href={`/course/${course?.courseId}${item.path}`} className="block">
                <Button className="w-full bg-black hover:bg-[#BCE94C] hover:text-black text-white transition-all duration-300 py-3 group/btn">
                  <Play className="w-4 h-4 mr-2 group-hover/btn:translate-x-1 transition-transform" />
                  Start Learning
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <Spinner className="w-8 h-8 text-[#BCE94C] animate-spin mx-auto mb-2" />
              <p className="text-sm text-gray-600">Creating your {item.name}...</p>
            </div>
          </div>
        )}

        {/* Hover Effect */}
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#BCE94C] transition-all duration-300 pointer-events-none"></div>
      </motion.div>
    </CometCard>
  );
}

export default MaterialCardItem;