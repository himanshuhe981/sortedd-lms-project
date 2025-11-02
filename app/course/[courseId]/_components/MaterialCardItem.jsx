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

// // ------------------------------chat gpt version--------------------------------------

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { RefreshCcw } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import Link from 'next/link';

function MaterialCardItem({ item, studyTypeContent, course, refreshData }) {
  const [loading, setLoading] = useState(false);

  // Find correct key case-insensitively (e.g. flashCard vs flashcard)
  const key = Object.keys(studyTypeContent || {}).find(
    (k) => k.toLowerCase() === item.type.toLowerCase()
  );
  const content = key ? studyTypeContent[key] : null;

  const GenerateContent = async () => {
    toast('Genrating your content')
    setLoading(true);

    let chapters = '';
    course?.courseLayout?.chapters?.forEach((chapter) => {
      chapters = (chapter.title || chapter.chapterTitle) + ',' + chapters;
    });

    try {
      const result = await axios.post('/api/study-type-content', {
        courseId: course?.courseId,
        type: item.name,
        chapters: chapters,
      });

      console.log(result);
      refreshData(true);
      toast('Your content is ready to view ')
    } catch (error) {
      console.error('Error generating study content:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link href={'/course/'+course?.courseId+item.path}>
    <div
      className={`border shadow-md rounded-lg p-4 flex flex-col items-center mt-4 
      ${!content ? 'grayscale' : ''}`}
    >
      {/* Status Badge */}
      {!content ? (
        <h2 className="p-1 px-2 bg-gray-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2">
          Generate
        </h2>
      ) : (
        <h2 className="p-1 px-2 bg-green-500 text-white rounded-full text-[10px] mb-2 border-gray-250 border-2">
          Ready
        </h2>
      )}

      <Image src={item.icon} alt={item.name} width={50} height={50} />
      <h2 className="font-mono mt-2">{item.name}</h2>
      <p className="text-gray-400 text-sm text-center mt-1">{item.desc}</p>

      {/* Action Button */}
      {!content ? (
        <Button
          variant="outline"
          className="mt-3 w-full"
          onClick={() => GenerateContent()}
          disabled={loading}
        >
          {loading && <RefreshCcw className="animate-spin mr-2" />}
          Generate
        </Button>
      ) : (
        <Button variant="outline" className="mt-3 w-full">
          View
        </Button>
      )}
    </div>
    </Link>
  );
}

export default MaterialCardItem;
