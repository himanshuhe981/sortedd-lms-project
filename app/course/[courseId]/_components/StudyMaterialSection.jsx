// import React, { useEffect,useState } from 'react'
// import MaterialCardItem from './MaterialCardItem'
// import axios from 'axios'
// import Link from 'next/link';

// function StudyMaterialSection({courseId,course}) {

//     const[studyTypeContent,setStudyTypeContent]=useState();

//     const MaterialList=[
//         {
        
//             name:'Notes/Chapters',
//             desc:'Read notes to prepare it',
//             icon:'/book.svg',
//             path:'/notes',
//             type:'notes'
        
//         },
//         {
        
//             name:'Flashcard',
//             desc:'Lock in your concepts',
//             icon:'/cards.svg',
//             path:'/flashcards',
//             type:'flashcard'
        
//         },{
        
//             name:'Quiz',
//             desc:'Great way to test your knowledge',
//             icon:'/Quiz.svg',
//             path:'/quiz',
//             type:'quiz'
        
//         },{
        
//             name:'Mindmap',
//             desc:'Revise Like Pro',
//             icon:'/mindmap.svg',
//             path:'/mindmap',
//             type:'mindmap'
        
//         }
// ]

//     useEffect(()=>{
//         GetStudymaterial();
//     },[])

//     const GetStudymaterial=async()=>{
//         const result=await axios.post('/api/study-type',{

//             courseId:courseId,
//             studyType:'ALL'

//         })
//         console.log("Received response:", result.data);

//         // console.log(result?.data,"ye wala data");
//         setStudyTypeContent(result.data);

//     }

//   return (
//     <div className='mt-4'>
//         <h2 className='font-semibold text-2xl my-2'>Study Material</h2>

//         <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
//             {MaterialList.map((item,index)=>(
                
//                 <MaterialCardItem key={index}  item={item} studyTypeContent={studyTypeContent} course={course} refreshData={GetStudymaterial} > </MaterialCardItem>
                
//             ))}
//         </div>

//     </div>
//   )
// }

// export default StudyMaterialSection 

//---------------responsive version--------------------------

import React, { useEffect, useState } from 'react'
import MaterialCardItem from './MaterialCardItem'
import axios from 'axios'

function StudyMaterialSection({courseId, course}) {
    const [studyTypeContent, setStudyTypeContent] = useState();
    const [loading, setLoading] = useState(true);

    const MaterialList = [
        {
            name: 'Notes/Chapters',
            desc: 'Read notes to prepare it',
            icon: '/book.svg',
            path: '/notes',
            type: 'notes'
        },
        {
            name: 'Flashcard',
            desc: 'Lock in your concepts',
            icon: '/cards.svg',
            path: '/flashcards',
            type: 'flashcard'
        },
        {
            name: 'Quiz',
            desc: 'Great way to test your knowledge',
            icon: '/Quiz.svg',
            path: '/quiz',
            type: 'quiz'
        },
        {
            name: 'Mindmap',
            desc: 'Revise Like Pro',
            icon: '/mindmap.svg',
            path: '/mindmap',
            type: 'mindmap'
        }
    ]

    useEffect(() => {
        GetStudymaterial();
    }, [courseId])

    const GetStudymaterial = async () => {
        try {
            setLoading(true);
            const result = await axios.post('/api/study-type', {
                courseId: courseId,
                studyType: 'ALL'
            });
            console.log("Received response:", result.data);
            setStudyTypeContent(result.data);
        } catch (error) {
            console.error("Error fetching study material:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className='mt-6 lg:mt-8 mx-4 sm:mx-6 lg:mx-8 xl:mx-12'>
            <h2 className='font-semibold text-xl sm:text-2xl lg:text-3xl my-3 sm:my-4'>Study Material</h2>
            
            <div className='grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8'>
                {MaterialList.map((item, index) => (
                    <MaterialCardItem 
                        key={index}  
                        item={item} 
                        studyTypeContent={studyTypeContent} 
                        course={course} 
                        refreshData={GetStudymaterial}
                        loading={loading}
                    />
                ))}
            </div>
        </div>
    )
}

export default StudyMaterialSection